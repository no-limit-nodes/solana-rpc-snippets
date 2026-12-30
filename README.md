<h1 align="center">Solana RPC API Examples: Copy-Paste Snippets in curl, TypeScript, JavaScript and Python</h1>

<p align="center">
  <b>Runnable Solana RPC snippets for the calls most projects need first: balances, slots by commitment, WebSocket slot streams and wallet history.</b><br>
  <sub>Short, dependency-light examples that work against any Solana RPC endpoint, including your own <a href="https://nolimitnodes.com/">NoLimitNodes</a> endpoint. The runnable versions of the NoLimitNodes Academy snippets page.</sub>
</p>

<p align="center">
  <a href="./LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-lightgrey?style=flat-square"></a>
  <a href="#the-snippets"><img alt="4 languages" src="https://img.shields.io/badge/languages-curl%20%7C%20TS%20%7C%20JS%20%7C%20Python-blue?style=flat-square"></a>
  <a href="#the-snippets"><img alt="4 RPC methods" src="https://img.shields.io/badge/RPC%20methods-4-green?style=flat-square"></a>
  <a href="https://nolimitnodes.com/"><img alt="Powered by NoLimitNodes" src="https://img.shields.io/badge/powered%20by-NoLimitNodes-FBDE00?style=flat-square&labelColor=000000"></a>
  <a href="#how-it-works"><img alt="JSON-RPC and WebSocket" src="https://img.shields.io/badge/transport-JSON--RPC%20%2B%20WebSocket-brightgreen?style=flat-square"></a>
  <a href="https://solana.com"><img alt="Solana Mainnet" src="https://img.shields.io/badge/solana-mainnet-9945FF?style=flat-square"></a>
</p>

<p align="center">
  <a href="#quickstart-run-a-solana-rpc-call-in-one-line">Quickstart</a> ·
  <a href="#the-snippets">Snippets</a> ·
  <a href="#running-each-language">Run</a> ·
  <a href="#notes">Notes</a> ·
  <a href="#use-cases">Use cases</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#learn-more-on-nolimitnodes-academy">Academy</a>
</p>

---

## What this is

Copy-paste **Solana RPC API examples** for the calls most projects need first: check a wallet balance, compare slots across commitment levels, stream new slots over WebSocket, and list a wallet's recent transactions. Each snippet is short, has no Solana SDK dependency and runs as-is, in curl, TypeScript, JavaScript or Python.

These are the runnable versions of the **[NoLimitNodes Academy Solana RPC snippets](https://nolimitnodes.com/academy/snippets)**. Each snippet links to the [Academy](https://nolimitnodes.com/academy) lesson that explains the concept behind it.

**If you've been looking for any of these, you're in the right place:**

- A **Solana getBalance curl example** that returns lamports
- How to **check a Solana wallet balance in TypeScript or Python** without an SDK
- A **getSlot commitment example** comparing `processed`, `confirmed` and `finalized`
- A **Solana slotSubscribe WebSocket example** in Node.js or Python
- A **getSignaturesForAddress example** to list a wallet's transaction history
- How to **flag failed Solana transactions** for an address
- A minimal **Solana JSON-RPC helper** in TypeScript and Python standard library

## Who this is for

- **Developers new to Solana** who want to see raw JSON-RPC requests and responses
- **Backend engineers** who prefer plain `fetch` or `urllib` over a full SDK
- **Shell users** who want quick `curl` checks against an endpoint
- **Anyone testing a new RPC endpoint** before wiring it into an app

## Quickstart: run a Solana RPC call in one line

### Step 1. (Optional) Get your own endpoint

Every snippet falls back to the public mainnet endpoint (`https://api.mainnet-beta.solana.com` and `wss://api.mainnet-beta.solana.com`) if you don't set one. That is fine for a first try, but it is heavily rate-limited and load-balanced. For steady results, get a dedicated endpoint at **[app.nolimitnodes.com/register](https://app.nolimitnodes.com/register)** (5-day free Pro trial, no credit card).

### Step 2. Clone and run

```bash
git clone https://github.com/no-limit-nodes/solana-rpc-snippets.git
cd solana-rpc-snippets

# Point at your own endpoint (falls back to the public mainnet endpoint if unset)
export NLN_RPC_URL="https://your-nln-rpc-endpoint"
export NLN_WS_URL="wss://your-nln-ws-endpoint"

./curl/slots-by-commitment.sh
```

Output:

```text
processed  381204901
confirmed  381204900
finalized  381204869
```

See [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node) for when a public endpoint stops being enough.

### Configuration

| Variable | Default | Used by |
|---|---|---|
| `NLN_RPC_URL` | `https://api.mainnet-beta.solana.com` | Every HTTP snippet (curl, TypeScript, Python) |
| `NLN_WS_URL` | `wss://api.mainnet-beta.solana.com` | The WebSocket snippets (`slot-subscribe.mjs`, `slot_subscribe.py`) |

The balance and history snippets take an optional address argument. The default is `vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg`.

## The snippets

| Snippet | RPC method | curl | TypeScript / JS | Python | Concept |
|---|---|---|---|---|---|
| Check a wallet balance | `getBalance` | [get-balance.sh](curl/get-balance.sh) | [get-balance.ts](typescript/get-balance.ts) | [get_balance.py](python/get_balance.py) | [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node) |
| Compare slots across commitment levels | `getSlot` | [slots-by-commitment.sh](curl/slots-by-commitment.sh) | [slots.ts](typescript/slots.ts) | [slots.py](python/slots.py) | [Slots, blocks and commitment levels](https://nolimitnodes.com/academy/solana-slots-blocks-commitment-explained) |
| Stream new slots over WebSocket | `slotSubscribe` | | [slot-subscribe.mjs](javascript/slot-subscribe.mjs) | [slot_subscribe.py](python/slot_subscribe.py) | [5 ways to get real-time Solana data](https://nolimitnodes.com/academy/ways-to-get-real-time-solana-data-compared) |
| List a wallet's recent transactions | `getSignaturesForAddress` | [wallet-history.sh](curl/wallet-history.sh) | [wallet-history.ts](typescript/wallet-history.ts) | [history.py](python/history.py) | [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node) |

### What each snippet prints

| Snippet | Output |
|---|---|
| `get-balance.sh` | The raw JSON-RPC response. `value` is the balance in lamports |
| `get-balance.ts`, `get_balance.py` | `<address>: <balance> SOL (slot <n>)` |
| `slots-by-commitment.sh` | One line per commitment level, as above |
| `slots.ts`, `slots.py` | The three slots plus the finality gap (`processed - finalized`) as one object or dict |
| `slot-subscribe.mjs`, `slot_subscribe.py` | `slot <n> (parent <n>)` for every slot notification |
| `wallet-history.sh` | The raw JSON-RPC response with the 20 most recent signatures |
| `wallet-history.ts`, `history.py` | One line per transaction: slot, ISO time, `ok` or `FAILED`, signature prefix |

The history snippets ask for 20 signatures at `confirmed` commitment.

## Running each language

### curl

```bash
./curl/get-balance.sh vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
./curl/slots-by-commitment.sh
./curl/wallet-history.sh vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
```

### TypeScript and JavaScript (Node 22+)

```bash
npm install
npm run balance -- vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
npm run slots
npm run history -- vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
npm run subscribe            # uses Node's built-in WebSocket
```

The TypeScript snippets share a small JSON-RPC helper in [`typescript/rpc.ts`](typescript/rpc.ts) built on `fetch`. `npm run typecheck` runs `tsc` with no emit.

### Python (3.9+)

```bash
cd python
python get_balance.py vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
python slots.py
python history.py vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
pip install -r requirements.txt && python slot_subscribe.py
```

Only the WebSocket snippet needs a package (`websockets`). The rest use the standard library, through the shared helper in [`python/rpc.py`](python/rpc.py).

## Notes

- **Lamports, not SOL.** `getBalance` returns lamports. Divide by 1,000,000,000 (1e9) to get SOL.
- **Commitment matters.** `processed` is newest but can be rolled back. `confirmed` has a supermajority vote. `finalized` can't be reverted, and it usually trails `processed` by about 30 slots. If the numbers come out in an odd order, your calls probably reached different nodes behind a load balancer. [Slots, blocks and commitment levels, explained](https://nolimitnodes.com/academy/solana-slots-blocks-commitment-explained) covers this in detail.
- **Keep sockets warm.** Many providers close idle WebSockets. The JS snippet sends a cheap `getVersion` every 30 seconds, and the Python one uses protocol pings. Neither reconnects on its own. Reconnect with backoff in production.
- **Need more than polling?** For every transaction of a program in real time, use Yellowstone gRPC. Start with the [Yellowstone gRPC TypeScript client](https://github.com/no-limit-nodes/yellowstone-grpc-typescript-client) and its [Academy walkthrough](https://nolimitnodes.com/academy/first-yellowstone-grpc-client-typescript).

## Use cases

- **Endpoint smoke tests.** Run `./curl/slots-by-commitment.sh` against a new endpoint to confirm it answers and is up to date.
- **Wallet balance checks.** Drop the `getBalance` snippet into a script or cron job.
- **Transaction history and failure checks.** Use the history snippet to spot failed transactions for an address.
- **Learning commitment levels.** Watch the gap between `processed` and `finalized` grow and shrink.
- **First real-time feed.** Use `slotSubscribe` to learn the WebSocket subscription pattern before moving to account or log subscriptions.

## How it works

Every HTTP snippet sends one JSON-RPC 2.0 `POST` (`{"jsonrpc":"2.0","id":1,"method":...,"params":[...]}`) to `NLN_RPC_URL` and reads `result`, or raises the `error` if there is one. The WebSocket snippets open `NLN_WS_URL`, send `slotSubscribe` and print each `slotNotification`. That is the whole surface: no SDK, no keypairs, no signing.

## Repo layout

```text
solana-rpc-snippets/
├── curl/
│   ├── get-balance.sh           # getBalance
│   ├── slots-by-commitment.sh   # getSlot x3
│   └── wallet-history.sh        # getSignaturesForAddress
├── typescript/
│   ├── rpc.ts                   # shared JSON-RPC helper
│   ├── get-balance.ts
│   ├── slots.ts
│   └── wallet-history.ts
├── javascript/
│   └── slot-subscribe.mjs       # slotSubscribe over Node's WebSocket
├── python/
│   ├── rpc.py                   # shared JSON-RPC helper (standard library)
│   ├── get_balance.py
│   ├── slots.py
│   ├── history.py
│   ├── slot_subscribe.py        # slotSubscribe with websockets
│   └── requirements.txt
├── package.json
├── package-lock.json
├── tsconfig.json
├── LICENSE
└── README.md
```

## FAQ

<details>
<summary><b>How do I check a Solana wallet balance with curl?</b></summary>

Send a JSON-RPC `POST` with method `getBalance` and the address as the only parameter. Run `./curl/get-balance.sh <ADDRESS>` to see it work. The response holds the balance in `result.value`, in lamports, plus the slot it was read at. Divide lamports by 1,000,000,000 to get SOL.
</details>

<details>
<summary><b>What is the difference between processed, confirmed and finalized?</b></summary>

`processed` is the newest slot a node has seen, but it can be rolled back. `confirmed` has a supermajority vote. `finalized` can't be reverted and usually trails `processed` by about 30 slots. Run the slots snippet to see the gap live, then read the Academy lesson on commitment levels.
</details>

<details>
<summary><b>How do I subscribe to new Solana slots over WebSocket?</b></summary>

Open a WebSocket to your RPC endpoint, send `{"jsonrpc":"2.0","id":1,"method":"slotSubscribe"}`, and handle each message whose `method` is `slotNotification`. The result holds `slot` and `parent`. `javascript/slot-subscribe.mjs` does this with Node's built-in WebSocket, and `python/slot_subscribe.py` uses the `websockets` package. Keep the socket warm with a periodic request or pings, and reconnect with backoff, because idle sockets get closed.
</details>

<details>
<summary><b>How do I get a Solana wallet's transaction history?</b></summary>

Call `getSignaturesForAddress` with the address and options such as `limit` and `commitment`. The snippets here ask for 20 signatures at `confirmed`. Each entry has the signature, slot, `blockTime` and `err`. A non-null `err` means the transaction failed, which the TypeScript and Python versions print as `FAILED`.
</details>

<details>
<summary><b>Do I need an API key to run these Solana RPC examples?</b></summary>

No. Every snippet falls back to the public mainnet endpoint when `NLN_RPC_URL` and `NLN_WS_URL` are unset. The public endpoint is heavily rate-limited and load-balanced, though, so results can be uneven. For steady results, set both variables to a dedicated endpoint, such as one from NoLimitNodes.
</details>

<details>
<summary><b>Why do my slots come out in an odd order?</b></summary>

Your calls probably reached different nodes behind a load balancer, and each node can be at a slightly different slot. That is common on public endpoints. A dedicated endpoint gives steadier results. Within one node, `processed` should always be at or ahead of `confirmed`, which should be at or ahead of `finalized`.
</details>

<details>
<summary><b>When should I use Yellowstone gRPC instead of RPC and WebSockets?</b></summary>

Use Yellowstone gRPC when you need every transaction of a program in real time, with filters applied on the server. RPC polling and simple WebSocket subscriptions are fine for balances, history and slot ticks. The Yellowstone gRPC TypeScript client repo and its Academy walkthrough are the next step.
</details>

## Learn more on NoLimitNodes Academy

- [Solana RPC code snippets](https://nolimitnodes.com/academy/snippets): the source page for this repo
- [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node): what the endpoint behind these calls does, and when the public one stops being enough
- [Slots, blocks and commitment levels, explained](https://nolimitnodes.com/academy/solana-slots-blocks-commitment-explained): the concept behind the slots snippet
- [5 ways to get real-time Solana data, compared](https://nolimitnodes.com/academy/ways-to-get-real-time-solana-data-compared): where `slotSubscribe` fits next to gRPC, webhooks and shreds
- [Your first Yellowstone gRPC client in TypeScript](https://nolimitnodes.com/academy/first-yellowstone-grpc-client-typescript): the next step after polling
- [Build a Solana new-pool alert bot](https://nolimitnodes.com/academy/build-new-pool-alert-bot-solana): a full project on a real-time stream
- [Send Solana transactions that land](https://nolimitnodes.com/academy/send-solana-transactions-that-land): the write side, once you can read
- [Practice quizzes](https://nolimitnodes.com/academy/practice): check what you learned in 60 seconds

## Contributing

Issues and pull requests are welcome. Keep new snippets short, runnable as-is and free of SDK dependencies, and add them to the table above.

## License

[MIT](./LICENSE).

## Related resources

- [NoLimitNodes](https://nolimitnodes.com/)
- [NoLimitNodes RPC nodes](https://nolimitnodes.com/products/rpc-nodes) and [WebSocket nodes](https://nolimitnodes.com/products/wss-nodes)
- [Solana RPC quickstart](https://nolimitnodes.com/docs/quickstarts/rpc) and [WebSocket quickstart](https://nolimitnodes.com/docs/quickstarts/websocket)
- [Solana RPC API reference](https://nolimitnodes.com/docs/api-reference/solana-rpc/overview)
- [Solana RPC guide](https://nolimitnodes.com/blog/solana-rpc-guide)
- [Glossary: processed, confirmed, finalized](https://nolimitnodes.com/glossary/processed-confirmed-finalized)
- [Solana JSON-RPC API docs](https://solana.com/docs/rpc)
- [JSON-RPC 2.0 specification](https://www.jsonrpc.org/specification)

## Related repositories

More open-source tools from NoLimitNodes:

- [solana-rpc-endpoints](https://github.com/no-limit-nodes/solana-rpc-endpoints): Free Solana RPC endpoints, tested for latency, slot lag and method support
- [solana-rpc-benchmark](https://github.com/no-limit-nodes/solana-rpc-benchmark): Benchmark latency, error rate and slot lag across Solana RPC endpoints
- [helius-rpc-alternative](https://github.com/no-limit-nodes/helius-rpc-alternative): Migration kit for moving a codebase to another Solana RPC endpoint
- [send-solana-transactions-that-land](https://github.com/no-limit-nodes/send-solana-transactions-that-land): Send Solana transactions with the right blockhash, compute limit and priority fee
- [solana-priority-fee-api](https://github.com/no-limit-nodes/solana-priority-fee-api): Live Solana priority fee and tip estimates
- [solana-token-holders](https://github.com/no-limit-nodes/solana-token-holders): Get every holder of an SPL or Token-2022 token with one RPC call
- [rpcx-examples](https://github.com/no-limit-nodes/rpcx-examples): Custom read-only Solana RPC methods for many wallets in one call

See [all NoLimitNodes repositories](https://github.com/no-limit-nodes).

---

<p align="center">
  <b>Ready to run these snippets on a dedicated Solana endpoint?</b><br>
  <a href="https://app.nolimitnodes.com/register">Register, get a 5-day free Pro trial, grab your endpoint →</a>
</p>
