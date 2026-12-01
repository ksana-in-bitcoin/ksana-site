// The English landing page (D-125): a prologue, a story in six acts that the scroll plays, then the sections a visitor
// comes back for. Strings may hold inline HTML; site paths in href="/…" are made page-relative.

export default {
  title: 'Ksana · Confirmed in an instant. Final on Bitcoin.',
  description:
    'Ksana is a proof-of-work smart-contract chain that confirms in about five seconds, writes every block into Bitcoin, and lets Bitcoin alone decide what is final.',

  hero: {
    status: 'Public signet',
    statusLive: (height) => `Public signet · block ${height}`,
    title: 'Confirmed in an <em>instant</em>.<br>Final on Bitcoin<span class="stop">.</span>',
    lede: 'A smart-contract chain that confirms in about five seconds and lets Bitcoin alone decide what is final.',
    primary: 'Open the signet wallet',
    secondary: 'Read the docs',
    dialLabel: 'An ensō drawn in one stroke, ringed by 120 ticks: 120 Ksana blocks of five seconds make one Bitcoin block of ten minutes.',
    chapters: 'The story, in four acts',
    scroll: 'Scroll, and time moves forward',
  },

  live: {
    label: 'Signet, live',
    fast: 'Fast lane',
    ago: (s) => `last block ${s} s ago`,
    tip: 'latest block',
    final: 'BTC-final',
    finalSub: 'final on Bitcoin',
    btc: 'Anchor',
    btcSub: 'Bitcoin signet block',
  },

  // The operation the acts follow, from its signature to its seal: its age, and the mark it has reached.
  story: {
    label: 'Your operation',
    pending: 'Signed',
    units: { s: '{n} s', min: '{n} min', h: '{h} h {m} min' },
  },

  acts: {
    clock: {
      label: 'Ten minutes',
      title: 'One Bitcoin block.<br>A hundred and twenty <em>instants</em>.',
      beats: [
        'In the time Bitcoin takes for one block, about ten minutes, Ksana confirms a hundred and twenty times.',
        {
          quote: 'A hundred and twenty <i lang="sa-Latn">kṣaṇas</i> make one <i lang="sa-Latn">tat-kṣaṇa</i>.',
          cite: 'Abhidharmakośa',
          text: 'The <i lang="sa-Latn">kṣaṇa</i>, the shortest unit of time in the Buddhist texts, gave the chain its name.',
        },
      ],
      tags: { count: 'block {n} of 120', block: 'one Bitcoin block' },
    },
    lane: {
      label: 'The fast lane',
      title: 'A block every<br>five <em>seconds</em>.',
      beats: [
        'Producers mine a proof-of-work block about every five seconds. Your operation executes the moment a block takes it in.',
        'Blocks found at the same moment are all kept: GHOSTDAG puts the whole block DAG in one order.',
      ],
      tags: {
        signed: 'signed',
        you: 'your operation',
        merged: 'found at the same moment, merged',
        parents: 'three parents',
        anchor: 'anchors: the Bitcoin block each has seen',
      },
    },
    seal: {
      label: 'Settlement and finality',
      title: 'Written into <em>Bitcoin</em>.<br>Decided by it.',
      beats: [
        'Every block’s data rides into ordinary Bitcoin transactions, where anyone can read it and no one can withhold it.',
        'At six Bitcoin confirmations every node decides the block final; undoing it means reorganizing Bitcoin itself. <a href="/docs/confirmations/">How long to wait</a>',
      ],
      tags: {
        confirmation: 'Bitcoin confirmation',
        confirmations: 'Bitcoin confirmations',
        decided: 'six confirmations: decided final',
        secured: 'the decision, six blocks deep',
      },
    },
    door: {
      label: 'Two ways in',
      title: 'Fast when you want it.<br>Unstoppable when you need it.',
      beats: [
        '<b>Path B.</b> Sign one message and pay a small fee in KSA: a producer includes it within seconds. No bitcoin needed.',
        '<b>Path C.</b> Put the operation in a Bitcoin transaction of your own, and every producer must include it. No one can keep you out.',
      ],
      tags: {
        signature: 'your signature',
        pathB: 'path B · in seconds',
        tx: 'your Bitcoin transaction',
        confirms: 'its confirmations',
        forced: 'forced inclusion',
        invalid: 'left it out: invalid',
      },
    },
  },

  reasons: {
    label: 'Why Ksana',
    title: 'No bridge. No new seed phrase.<br>No premine.',
    points: [
      {
        icon: 'nobridge',
        title: 'Nothing to trust but Bitcoin',
        text: 'No bridge holds your bitcoin, and an indexer that reads only Bitcoin rebuilds the chain and checks every state root.',
      },
      {
        icon: 'wallet',
        title: 'Your Bitcoin wallet is your account',
        text: 'One Taproot address for both chains; Unisat and Xverse sign Ksana operations.',
      },
      {
        icon: 'cpu',
        title: 'Mined on CPUs, no premine',
        text: 'Argon2id for ordinary CPUs, and every KSA is a block reward.',
      },
      {
        icon: 'contract',
        title: 'Contracts that read Bitcoin',
        text: 'Rust to WebAssembly with exact gas: read Bitcoin headers and verify Bitcoin payments.',
      },
    ],
  },

  ksa: {
    label: 'KSA',
    title: 'Issued by work, capped at 210 million.',
    intro: 'KSA pays fees and gas. Every coin is a block reward, and the reward halves over decades.',
    stats: [
      { value: '210,000,000', label: 'KSA, the most there will ever be' },
      { value: '4.2', label: 'KSA per reward slot, one slot per 5 s' },
      { value: '2 · 4 · 8', label: 'years between halvings: the first after 2, the next after 4, then every 8' },
      { value: '≈ 220', label: 'years until the reward per slot reaches zero' },
    ],
    chartCaption: 'KSA issued over time on mainnet.',
    note: 'Mainnet has not launched. Signet KSA is test money with no value.',
    more: 'Rewards, fees and the carrier reward',
    moreHref: '/docs/ksa/',
  },

  build: {
    label: 'Build',
    title: 'Build with the tools you know.',
    intro: 'A TypeScript SDK, contracts in Rust compiled to WebAssembly, a CLI, and a JSON-RPC under all three.',
    links: [
      { label: 'Quickstart', href: '/docs/quickstart/' },
      { label: 'TypeScript SDK', href: '/docs/sdk/' },
      { label: 'Write a contract', href: '/docs/contracts/' },
      { label: 'JSON-RPC', href: '/docs/rpc/' },
      { label: 'Run a node', href: '/docs/run-a-node/' },
      { label: 'Run an indexer', href: '/docs/run-an-indexer/' },
    ],
    playground: {
      text: 'Or start in the browser: a token, an NFT collection, an AMM and more, ready to deploy on the signet.',
      cta: 'Open the playground',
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
const params = await rpc.getParams(SIGNET); // refuses a node on another network
const wallet = new UnisatAdapter(); // the wallet's Taproot address is your Ksana account
const account = fromHex((await wallet.getAccount()).account, 32);

const { nonce } = await rpc.getAccount(account);
const { path_b } = await rpc.estimateFee();
const op = await signVmopWithWallet(
  {
    version: VMOP_VERSION,
    chain_id: params.chain_id,
    account,
    nonce,
    fee: { kind: 'Token', amount: 2n * path_b.amount }, // path B: the fee is paid in KSA
    max_gas: 10_000n, // a transfer uses exactly 10,000 gas
    action: {
      kind: 'AssetTransfer',
      asset: ksaAssetId(),
      to: parseAccount('tb1p…', btcNetworkOf(params)),
      amount: 100_000_000n, // 1 KSA: 8 decimals
    },
  },
  wallet, // one BIP322 signature in the wallet, no bitcoin spent
);
const { op_id } = await rpc.submitOp(op); // fast-confirmed in about 5 s
`,
      },
      {
        title: 'Rust contract',
        lang: 'rust',
        code: `#![cfg_attr(target_arch = "wasm32", no_std)]
extern crate alloc;

use ksana_contract_sdk::{self as sdk, storage, CallResult};

sdk::entry!(dispatch);

/// A counter anyone can bump; every bump is an event.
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
        title: 'CLI',
        lang: 'sh',
        code: `# A new key, and its account's signet address
ksana-cli key --chain signet alice.key

# Send 1 KSA on path B (amounts in base units: KSA has 8 decimals) and wait until it executes
export KSANA_RPC={{signet.rpc}}
ksana-cli transfer --chain signet --key alice.key --to tb1p… --amount 100000000 --fee-token 1 --wait

# The same op reads btc_final five Bitcoin blocks after its block's data has six confirmations
ksana-cli op <op_id>
`,
      },
    ],
  },

  status: {
    label: 'Where it stands',
    states: { done: 'Done', now: 'Now', next: 'Next' },
    title: 'Fast blocks.<br>A careful launch.',
    items: [
      {
        state: 'done',
        title: 'Specification frozen',
        text: 'The consensus rules froze on 5&nbsp;October 2026; changes go through the upgrade schedule.',
      },
      {
        state: 'done',
        title: 'Audited and attacked',
        text: 'Internal audits, adversarial reorg tests, fuzzing and soak tests against the indexer.',
      },
      {
        state: 'now',
        title: 'Public signet',
        text: 'Live on Bitcoin’s public signet with a wallet, an indexer and a faucet. Test coins only.',
      },
      {
        state: 'next',
        title: 'Mainnet',
        text: 'Not launched: the signet runs for at least four weeks first.',
      },
    ],
  },

  coda: {
    title: 'Send one operation.<br>Watch it reach <em>Bitcoin</em>.',
    primary: 'Try it on signet',
    secondary: 'Start with the quickstart',
    secondaryHref: '/docs/quickstart/',
  },
};
