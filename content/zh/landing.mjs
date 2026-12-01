// The Chinese landing page: the English one (content/en/landing.mjs) in Chinese, with the same keys and markup.

export default {
  title: 'Ksana · 瞬间确认，最终在比特币上落定',
  description: 'Ksana 是一条工作量证明的智能合约链：约五秒确认，把每个区块写进比特币，哪些区块最终只由比特币决定。',

  hero: {
    status: '公开 signet',
    statusLive: (height) => `公开 signet · 区块 ${height}`,
    title: '<em>瞬间</em>确认，<br>最终在比特币上落定<span class="stop">。</span>',
    lede: '一条智能合约链：约五秒确认，哪些区块算最终，只由比特币决定。',
    primary: '打开 signet 钱包',
    secondary: '阅读文档',
    dialLabel: '一笔画成的圆相，外圈 120 道刻度：120 个五秒的 Ksana 区块，正好是一个十分钟的比特币区块。',
    chapters: '四幕故事',
    scroll: '向下滚动，时间就往前走',
  },

  live: {
    label: 'Signet 实时',
    fast: '快轨',
    ago: (s) => `上一块 ${s} 秒前`,
    tip: '最新区块',
    final: 'BTC 最终',
    finalSub: '比特币上已落定',
    btc: '锚定',
    btcSub: '比特币区块高度',
  },

  story: {
    label: '你的操作',
    pending: '已签名',
    units: { s: '{n} 秒', min: '{n} 分钟', h: '{h} 小时 {m} 分' },
  },

  acts: {
    clock: {
      label: '十分钟',
      title: '一个比特币区块，<br>一百二十个<em>刹那</em>。',
      beats: [
        '比特币出一个块要十分钟左右，这段时间里 Ksana 能确认一百二十次。',
        {
          quote: '刹那百二十，为一怛刹那。',
          cite: '《阿毗达磨俱舍论》',
          text: '刹那（<i lang="sa-Latn">kṣaṇa</i>）是佛典里最短的时间单位，这条链由此得名。',
        },
      ],
      tags: { count: '第 {n} / 120 块', block: '一个比特币区块' },
    },
    lane: {
      label: '快轨',
      title: '每一个<em>刹那</em>，<br>出一个块。',
      beats: [
        '出块者大约每五秒挖出一个工作量证明区块。区块一收进你的操作，它就立即执行。',
        '同一时刻挖出的几个区块都会保留，GHOSTDAG 把整个区块 DAG 排成一个顺序。',
      ],
      tags: {
        signed: '已签名',
        you: '你的操作',
        merged: '同一刻挖出，一并合并',
        parents: '三个父块',
        anchor: '锚定：每块见过的比特币区块',
      },
    },
    seal: {
      label: '结算与最终性',
      title: '写进<em>比特币</em>，<br>由它落定。',
      beats: [
        '每个区块的数据都写进普通的比特币交易，任何人都能读到，谁也扣不下来。',
        '有了 6 个比特币确认，每个节点都判定这个区块为最终；要推翻它，就得重组比特币本身。<a href="/docs/confirmations/">要等多久</a>',
      ],
      tags: {
        confirmation: '个比特币确认',
        confirmations: '个比特币确认',
        decided: '6 个确认：判定为最终',
        secured: '这一判定，也有六块深',
      },
    },
    door: {
      label: '两种提交方式',
      title: '想快时够快，<br>要紧时谁也拦不住。',
      beats: [
        '<b>路径 B。</b>签一条消息，付一点 KSA 手续费，几秒内就被出块者收进区块。不需要比特币。',
        '<b>路径 C。</b>把操作放进你自己的比特币交易，每个出块者都必须收录它，谁也拦不住你。',
      ],
      tags: {
        signature: '你的签名',
        pathB: '路径 B · 几秒内',
        tx: '你的比特币交易',
        confirms: '它的确认',
        forced: '强制收录',
        invalid: '漏掉它：无效',
      },
    },
  },

  reasons: {
    label: '为什么是 Ksana',
    title: '没有跨链桥，不用新助记词，<br>没有预挖。',
    points: [
      {
        icon: 'nobridge',
        title: '只需信任比特币',
        text: '没有跨链桥保管你的比特币；只读比特币的索引器能重建整条链，核验每个状态根。',
      },
      {
        icon: 'wallet',
        title: '比特币钱包就是你的账户',
        text: '两条链共用一个 Taproot 地址，Unisat 和 Xverse 都能签 Ksana 操作。',
      },
      {
        icon: 'cpu',
        title: 'CPU 挖矿，没有预挖',
        text: 'Argon2id 为普通 CPU 设计，每一枚 KSA 都是出块奖励。',
      },
      {
        icon: 'contract',
        title: '能读比特币的合约',
        text: 'Rust 编译成 WebAssembly，gas 精确计量；能读比特币区块头，核验比特币付款。',
      },
    ],
  },

  ksa: {
    label: 'KSA',
    title: '靠工作量发行，<br>上限 2.1 亿。',
    intro: 'KSA 用来付手续费和 gas。每一枚都是出块奖励，奖励在几十年里逐步减半。',
    stats: [
      { value: '210,000,000', label: 'KSA，总量永远不会更多' },
      { value: '4.2', label: '每个奖励槽的 KSA，5 秒一槽' },
      { value: '2 · 4 · 8', label: '减半间隔（年）：2 年后第一次，再过 4 年第二次，之后每 8 年一次' },
      { value: '≈ 220', label: '年后，每个奖励槽的奖励降到零' },
    ],
    chartCaption: '主网 KSA 的发行曲线。',
    note: '主网尚未上线。signet 上的 KSA 是没有价值的测试币。',
    more: '奖励、手续费与携带者报酬',
    moreHref: '/docs/ksa/',
  },

  build: {
    label: '开发',
    title: '用你熟悉的<br>工具开发。',
    intro: 'TypeScript SDK、用 Rust 编译成 WebAssembly 的合约、命令行工具，以及它们共用的 JSON-RPC。',
    links: [
      { label: '快速上手', href: '/docs/quickstart/' },
      { label: 'TypeScript SDK', href: '/docs/sdk/' },
      { label: '编写合约', href: '/docs/contracts/' },
      { label: 'JSON-RPC', href: '/docs/rpc/' },
      { label: '运行节点', href: '/docs/run-a-node/' },
      { label: '运行索引器', href: '/docs/run-an-indexer/' },
    ],
    playground: {
      text: '也可以直接在浏览器里开始：代币、NFT、AMM 等示例，在 signet 上一键部署。',
      cta: '打开 Playground',
    },
    code: [
      {
        title: 'TypeScript',
        lang: 'ts',
        code: `import {
  KsanaRpcClient,
  SIGNET,
  UnisatAdapter,
  VMOP_VERSION,
  btcNetworkOf,
  fromHex,
  ksaAssetId,
  parseAccount,
  signVmopWithWallet,
} from '@ksana/sdk';

const rpc = new KsanaRpcClient('{{signet.rpc}}');
const params = await rpc.getParams(SIGNET); // 节点若在别的网络上，这里会拒绝
const wallet = new UnisatAdapter(); // 钱包的 Taproot 地址就是你的 Ksana 账户
const account = fromHex((await wallet.getAccount()).account, 32);

const { nonce } = await rpc.getAccount(account);
const { path_b } = await rpc.estimateFee();
const op = await signVmopWithWallet(
  {
    version: VMOP_VERSION,
    chain_id: params.chain_id,
    account,
    nonce,
    fee: { kind: 'Token', amount: 2n * path_b.amount }, // 路径 B：手续费用 KSA 支付
    max_gas: 10_000n, // 一笔转账正好用 10,000 gas
    action: {
      kind: 'AssetTransfer',
      asset: ksaAssetId(),
      to: parseAccount('tb1p…', btcNetworkOf(params)),
      amount: 100_000_000n, // 1 KSA：8 位小数
    },
  },
  wallet, // 钱包里签一次 BIP322，不花一聪比特币
);
const { op_id } = await rpc.submitOp(op); // 约 5 秒快轨确认
`,
      },
      {
        title: 'Rust 合约',
        lang: 'rust',
        code: `#![cfg_attr(target_arch = "wasm32", no_std)]
extern crate alloc;

use ksana_contract_sdk::{self as sdk, storage, CallResult};

sdk::entry!(dispatch);

/// 一个谁都能加一的计数器；每次加一都发出一个事件。
pub fn dispatch(method: &str, args: &[u8]) -> CallResult {
    match method {
        "init" => {
            sdk::decode::<()>(args)?;
            storage::write(b"count", &0u64);
            sdk::ok(&())
        }
        "bump" => {
            sdk::decode::<()>(args)?;
            let count: u64 = storage::read(b"count")?.unwrap_or(0);
            let next = count.checked_add(1).ok_or(b"overflow".to_vec())?;
            storage::write(b"count", &next);
            sdk::emit(&("bumped", sdk::caller(), next));
            sdk::ok(&next)
        }
        "count" => sdk::ok(&storage::read::<u64>(b"count")?.unwrap_or(0)),
        _ => sdk::revert("unknown method"),
    }
}
`,
      },
      {
        title: '命令行',
        lang: 'sh',
        code: `# 新建一把私钥，并显示其账户的 signet 地址
ksana-cli key --chain signet alice.key

# 走路径 B 转 1 KSA（金额以基本单位计：KSA 有 8 位小数），并等到它执行
export KSANA_RPC={{signet.rpc}}
ksana-cli transfer --chain signet --key alice.key --to tb1p… --amount 100000000 --fee-token 1 --wait

# 所在区块的数据有了 6 个比特币确认，再过 5 个比特币区块，同一笔操作就显示 btc_final
ksana-cli op <op_id>
`,
      },
    ],
  },

  status: {
    label: '进展',
    states: { done: '已完成', now: '进行中', next: '下一步' },
    title: '出块要快，<br>上线要稳。',
    items: [
      {
        state: 'done',
        title: '规范已冻结',
        text: '共识规则已于 2026 年 10 月 5 日冻结，此后的改动都走升级时间表。',
      },
      {
        state: 'done',
        title: '审计与攻防',
        text: '内部审计、重组对抗测试、模糊测试，以及对照索引器的长时间运行测试。',
      },
      {
        state: 'now',
        title: '公开 signet',
        text: '已在比特币公开 signet 上运行，有钱包、索引器和水龙头。只用测试币。',
      },
      {
        state: 'next',
        title: '主网',
        text: '尚未上线：signet 要先运行至少四周。',
      },
    ],
  },

  coda: {
    title: '发一笔操作，<br>看它写进<em>比特币</em>。',
    primary: '在 signet 上试试',
    secondary: '从快速上手开始',
    secondaryHref: '/docs/quickstart/',
  },
};
