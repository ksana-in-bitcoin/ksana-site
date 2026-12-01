// The snow peaks behind the first screen, as a halftone. scripts/make-peaks.mjs draws the mountains into a small picture
// (how bright the ground is, how far, how much of it shows through the mist); here every cell of a square grid reads the
// picture where it lies, is shaded in colour (a dawn sky over cold ranges, the first sun on the summit's snow, mist at
// their feet) and is drawn as one dot whose size is its strength, ordered-dithered so that gradients read as texture.
// The mist drifts and a few stars breathe, where motion is welcome. Without this script the first screen is the same
// page without a backdrop.
//
// <canvas data-peaks data-src="…peaks.png" data-at=".dial" data-summit="0 -0.1" data-span="3.4">: the summit stands at
// the middle of the element data-at names, moved by data-summit times that element's width, and the whole picture is
// data-span times as wide as it. data-ebb="0.42 0.64" lets the mountains dissolve between those two distances below the
// element's middle, again in its widths. Without data-at the numbers are fractions of the canvas itself.
// The canvas's style gives the rest: --peaks-cell the side of a cell, and --peaks-mode whether the page is paper (ink
// dots, larger where darker) or night (light dots, larger where brighter).

const FPS = 12;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
// 4×4 ordered dither, centred on 0
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => v / 16 - 0.47);
// the radius of each of the three dots, in cells
const DOT = [0, 0.17, 0.3, 0.44];

const hex = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16) / 255);
const mixc = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const lum = (c) => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];

// Two palettes: dots of ink on the paper by day, dots of light on the night page
const THEMES = {
  paper: {
    zenith: hex('#5d7fb0'), sky: hex('#a7bdd8'), dawn: hex('#f1c39a'),
    near: hex('#1f2b47'), far: hex('#7c93b8'), snow: hex('#9db1cf'), crest: hex('#d9653f'), mist: hex('#b9c7da'),
  },
  night: {
    zenith: hex('#16234a'), sky: hex('#2f4275'), dawn: hex('#d98b62'),
    near: hex('#25335a'), far: hex('#6a80b4'), snow: hex('#e4ebf7'), crest: hex('#ffb27a'), mist: hex('#7f91b8'),
  },
};

const clamp = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

function hash(x, y) {
  let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ 0x5bd1e995;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}

function noise(x, y) {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const u = fx * fx * (3 - 2 * fx);
  const v = fy * fy * (3 - 2 * fy);
  const a = hash(ix, iy);
  const b = hash(ix + 1, iy);
  const c = hash(ix, iy + 1);
  const d = hash(ix + 1, iy + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

/** The picture's pixels and where its highest summit is. */
async function load(src) {
  const img = new Image();
  img.src = src;
  await img.decode();
  const c = document.createElement('canvas');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(img, 0, 0);
  const { data, width, height } = g.getImageData(0, 0, c.width, c.height);
  for (let y = 0; y < height; y++) {
    let from = -1;
    let to = -1;
    for (let x = 0; x < width; x++) {
      if (data[(y * width + x) * 4 + 1] === 255) continue;
      if (from < 0) from = x;
      to = x;
    }
    if (from >= 0) return { data, width, height, sx: (from + to + 1) / 2, sy: y };
  }
  throw new Error('an empty picture');
}

export async function peaks(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const pic = await load(canvas.dataset.src);
  const at = canvas.dataset.at ? document.querySelector(canvas.dataset.at) : null;
  const [dx, dy] = (canvas.dataset.summit || '0.5 0.3').split(' ').map(Number);
  const span = Number(canvas.dataset.span || 1.4);
  const [e0, e1] = (canvas.dataset.ebb || '').split(' ').map(Number);

  // the grid: for each cell how much of the ground shows, how bright and how far it is, how much of the first sun it
  // catches, how high it stands in the picture, how much sky it shows and where in it, and a number of its own
  let cols = 0;
  let rows = 0;
  let cell = 6;
  let cover = new Float32Array(0);
  let bright = new Float32Array(0);
  let far = new Float32Array(0);
  let crest = new Float32Array(0);
  let high = new Float32Array(0);
  let sky = new Float32Array(0);
  let skyAt = new Float32Array(0);
  let warm = new Float32Array(0);
  let rank = new Float32Array(0);
  let night = false;
  let pal = THEMES.paper;
  let born = 0;

  function sample(bx, by, out) {
    const { data, width, height } = pic;
    if (bx < 0 || by < 0 || bx > width - 1 || by > height - 1) {
      out[0] = 0;
      out[1] = 1;
      out[2] = 0;
      return;
    }
    const x0 = Math.floor(bx);
    const y0 = Math.floor(by);
    const x1 = Math.min(width - 1, x0 + 1);
    const y1 = Math.min(height - 1, y0 + 1);
    const fx = bx - x0;
    const fy = by - y0;
    const p = (x, y, k) => data[(y * width + x) * 4 + k];
    const mix = (k) => (p(x0, y0, k) * (1 - fx) + p(x1, y0, k) * fx) * (1 - fy) + (p(x0, y1, k) * (1 - fx) + p(x1, y1, k) * fx) * fy;
    out[0] = mix(0) / 255;
    out[1] = mix(1) / 255;
    out[2] = mix(2) / 255;
  }

  function layout() {
    const box = canvas.getBoundingClientRect();
    const w = box.width;
    const h = box.height;
    if (!w || !h) return false;
    const style = getComputedStyle(canvas);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cell = parseFloat(style.getPropertyValue('--peaks-cell')) || 6;
    cols = Math.ceil(w / cell);
    rows = Math.ceil(h / cell);
    night = style.getPropertyValue('--peaks-mode').trim() === 'glow';
    pal = night ? THEMES.night : THEMES.paper;

    // where the summit stands and how many pixels of the screen one pixel of the picture takes
    let px = dx * w;
    let py = dy * h;
    let scale = (span * w) / pic.width;
    let ebbFrom = e0 * h;
    let ebbTo = e1 * h;
    let unit = w;
    if (at) {
      const r = at.getBoundingClientRect();
      px = r.left - box.left + r.width / 2 + dx * r.width;
      py = r.top - box.top + r.height / 2 + dy * r.width;
      scale = (span * r.width) / pic.width;
      ebbFrom = r.top - box.top + r.height / 2 + e0 * r.width;
      ebbTo = r.top - box.top + r.height / 2 + e1 * r.width;
      unit = r.width;
    }
    // the sun is low on the left of the summit, just below the skyline
    const sunX = px - 0.7 * unit;
    const sunY = py + 0.32 * unit;

    const n = cols * rows;
    cover = new Float32Array(n);
    bright = new Float32Array(n);
    far = new Float32Array(n);
    crest = new Float32Array(n);
    high = new Float32Array(n);
    sky = new Float32Array(n);
    skyAt = new Float32Array(n);
    warm = new Float32Array(n);
    rank = new Float32Array(n);
    const s = [0, 0, 0];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const x = (c + 0.5) * cell;
        const y = (r + 0.5) * cell;
        sample(pic.sx + (x - px) / scale, pic.sy + (y - py) / scale, s);
        const ebb = ebbTo > ebbFrom ? 1 - smooth(ebbFrom, ebbTo, y) : 1;
        cover[i] = s[2] * ebb;
        bright[i] = s[0];
        far[i] = s[1];
        const below = (y - py) / scale / (pic.height - pic.sy);
        crest[i] = smooth(0.42, 0.78, s[0]) * (1 - smooth(0.05, 0.34, below));
        high[i] = clamp((pic.sy + (y - py) / scale) / pic.height);
        // the sky: deep at the top, paling down to the skyline, gone below the mountains' feet
        skyAt[i] = clamp(y / Math.max(1, ebbFrom));
        sky[i] = 1 - smooth(ebbFrom - 0.25 * unit, ebbFrom + 0.05 * unit, y);
        warm[i] = Math.exp(-Math.hypot((x - sunX) / 1.6, y - sunY) / (0.55 * unit));
        rank[i] = hash(c, r);
      }
    }
    return true;
  }

  // dots grouped by colour, each colour one path
  const groups = new Map();
  const colour = [0, 0, 0];

  function shade(i, c, r, t, shown) {
    const T = pal;
    // the sky's colour and strength
    const v = skyAt[i];
    let col = v < 0.55 ? mixc(T.zenith, T.sky, v / 0.55) : mixc(T.sky, T.dawn, smooth(0.55, 1, v) * 0.55);
    col = mixc(col, T.dawn, clamp(warm[i] * 1.1) * 0.8);
    let level = sky[i] * (night ? 0.14 + 0.18 * v + 0.4 * warm[i] : 0.08 + 0.14 * v + 0.3 * warm[i]);
    // a few stars breathe in the upper night
    if (night && rank[i] < 0.01 && v < 0.6) level = Math.max(level, sky[i] * (0.5 + 0.4 * Math.sin(t * 0.9 + rank[i] * 900)));

    let a = Math.pow(cover[i], 0.55);
    if (a > 0.02) {
      // the mountains come out of the mist from the top down, cell by cell
      if (shown < 1) a *= smooth(0, 0.22, shown * 1.25 - (0.55 * high[i] + 0.3 * rank[i]));
      // the ground: rock nearer is deeper, snow lit by the low sun, the first light warm on the summit, haze far off
      let g = mixc(T.near, T.far, Math.pow(far[i], 1.4));
      g = mixc(g, T.snow, smooth(0.25, 0.85, bright[i]));
      g = mixc(g, T.crest, crest[i] * 0.85);
      g = mixc(g, T.sky, Math.pow(far[i], 3) * 0.35);
      const l = lum(g);
      let gl = night ? 0.2 + 0.8 * Math.pow(l, 0.85) : 0.2 + 0.8 * Math.pow(1 - l, 0.8);
      if (crest[i] > 0.2) gl = Math.max(gl, 0.35 + 0.5 * crest[i]);
      // the mist: veils that drift to the right, thick at the mountains' feet and thin at the summit
      const veil = smooth(0.4, 0.8, noise(c * 0.03 - t * 0.02, r * 0.11 + t * 0.005) * 0.7 + noise(c * 0.08 - t * 0.04, r * 0.24) * 0.3) * smooth(0.15, 0.7, high[i]);
      g = mixc(g, T.mist, veil * 0.75);
      gl += ((night ? 0.32 : 0.18) - gl) * veil * 0.7;
      col = mixc(col, g, a);
      level = level * (1 - a) + gl * a;
    }
    colour[0] = col[0];
    colour[1] = col[1];
    colour[2] = col[2];
    return level;
  }

  function draw(now) {
    const t = now / 1000;
    const shown = reduce.matches ? 1 : clamp((now - born) / 2600);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const g of groups.values()) g.length = 0;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        const level = shade(i, c, r, t, shown);
        const step = Math.max(0, Math.min(3, Math.round(clamp(level) * 3 + BAYER[(r & 3) * 4 + (c & 3)])));
        if (!step) continue;
        // in steps of 1/12 per channel, so that a few dozen colours make the picture, as a palette would
        const key = (Math.round(colour[0] * 12) * 13 + Math.round(colour[1] * 12)) * 13 + Math.round(colour[2] * 12);
        let g = groups.get(key);
        if (!g) groups.set(key, (g = []));
        g.push(c, r, step);
      }
    }
    for (const [key, g] of groups) {
      if (!g.length) continue;
      const b = key % 13;
      const gg = Math.floor(key / 13) % 13;
      const rr = Math.floor(key / 169);
      ctx.fillStyle = `rgb(${Math.round((rr / 12) * 255)} ${Math.round((gg / 12) * 255)} ${Math.round((b / 12) * 255)})`;
      ctx.beginPath();
      for (let k = 0; k < g.length; k += 3) {
        const x = (g[k] + 0.5) * cell;
        const y = (g[k + 1] + 0.5) * cell;
        const rad = DOT[g[k + 2]] * cell;
        ctx.moveTo(x + rad, y);
        ctx.arc(x, y, rad, 0, Math.PI * 2);
      }
      ctx.fill();
    }
  }

  // Frames ---------------------------------------------------------------------------------------------------------------
  let ready = false;
  let visible = true;
  let timer = 0;
  let last = 0;

  function frame(now) {
    timer = 0;
    if (!ready || !visible || document.hidden) return;
    if (now - last >= 1000 / FPS - 4) {
      last = now;
      draw(now);
    }
    if (!reduce.matches) timer = requestAnimationFrame(frame);
  }

  function wake() {
    if (!timer) timer = requestAnimationFrame(frame);
  }

  function again() {
    ready = layout();
    last = 0;
    wake();
  }

  born = performance.now();
  again();
  canvas.classList.add('is-drawn');
  const sizes = new ResizeObserver(again);
  sizes.observe(canvas);
  if (at) sizes.observe(at);
  const seen = new IntersectionObserver((entries) => {
    visible = entries[entries.length - 1].isIntersecting;
    if (visible) wake();
  });
  seen.observe(canvas);
  document.addEventListener('visibilitychange', wake);
  // the theme: the reader's choice on the root element, or the system's
  const theme = new MutationObserver(again);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  const dark = matchMedia('(prefers-color-scheme: dark)');
  dark.addEventListener('change', again);
  reduce.addEventListener('change', again);

  // for a page that takes the canvas away again
  return () => {
    ready = false;
    if (timer) cancelAnimationFrame(timer);
    sizes.disconnect();
    seen.disconnect();
    theme.disconnect();
    document.removeEventListener('visibilitychange', wake);
    dark.removeEventListener('change', again);
    reduce.removeEventListener('change', again);
  };
}

for (const canvas of document.querySelectorAll('canvas[data-peaks]')) peaks(canvas).catch(() => {});
