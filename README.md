# Solana RPC Code Snippets (curl, TypeScript, JavaScript, Python)

Copy-paste **Solana RPC API examples** for the calls most projects need first: check a wallet balance, compare slots across commitment levels, stream new slots over WebSocket, and list a wallet's recent transactions. Each snippet is short, has no SDK dependency and runs as-is.

These are the runnable versions of the [NoLimitNodes Academy Solana RPC snippets](https://nolimitnodes.com/academy/snippets). Each snippet links to the [Academy](https://nolimitnodes.com/academy) lesson that explains the concept behind it.

```bash
$ ./curl/slots-by-commitment.sh
processed  381204901
confirmed  381204900
finalized  381204869
```

## Quick start

```bash
git clone https://github.com/no-limit-nodes/solana-rpc-snippets.git
cd solana-rpc-snippets

# Point at your own endpoint (falls back to the public mainnet endpoint if unset)
export NLN_RPC_URL="https://your-nln-rpc-endpoint"   # from https://app.nolimitnodes.com/register
export NLN_WS_URL="wss://your-nln-ws-endpoint"
```

The public endpoint is fine for a first try, but it is heavily rate-limited and load-balanced. A dedicated endpoint gives steady results. See [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node) for when a public endpoint stops being enough.

## The snippets

| Snippet | RPC method | curl | TypeScript / JS | Python | Concept |
|---|---|---|---|---|---|
| Check a wallet balance | `getBalance` | [get-balance.sh](curl/get-balance.sh) | [get-balance.ts](typescript/get-balance.ts) | [get_balance.py](python/get_balance.py) | [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node) |
| Compare slots across commitment levels | `getSlot` | [slots-by-commitment.sh](curl/slots-by-commitment.sh) | [slots.ts](typescript/slots.ts) | [slots.py](python/slots.py) | [Slots, blocks and commitment levels](https://nolimitnodes.com/academy/solana-slots-blocks-commitment-explained) |
| Stream new slots over WebSocket | `slotSubscribe` | | [slot-subscribe.mjs](javascript/slot-subscribe.mjs) | [slot_subscribe.py](python/slot_subscribe.py) | [5 ways to get real-time Solana data](https://nolimitnodes.com/academy/ways-to-get-real-time-solana-data-compared) |
| List a wallet's recent transactions | `getSignaturesForAddress` | [wallet-history.sh](curl/wallet-history.sh) | [wallet-history.ts](typescript/wallet-history.ts) | [history.py](python/history.py) | [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node) |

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

### Python (3.9+)

```bash
cd python
python get_balance.py vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
python slots.py
python history.py vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg
pip install -r requirements.txt && python slot_subscribe.py
```

Only the WebSocket snippet needs a package (`websockets`). The rest use the standard library.

## Notes

- **Lamports, not SOL.** `getBalance` returns lamports. Divide by 1,000,000,000 (1e9) to get SOL.
- **Commitment matters.** `processed` is newest but can be rolled back. `confirmed` has a supermajority vote. `finalized` can't be reverted, and it usually trails `processed` by about 30 slots. If the numbers come out in an odd order, your calls probably reached different nodes behind a load balancer. [Slots, blocks and commitment levels, explained](https://nolimitnodes.com/academy/solana-slots-blocks-commitment-explained) covers this in detail.
- **Keep sockets warm.** Many providers close idle WebSockets. The JS snippet sends a cheap `getVersion` every 30 seconds, and the Python one uses protocol pings. Reconnect with backoff in production.
- **Need more than polling?** For every transaction of a program in real time, use Yellowstone gRPC. Start with the [Yellowstone gRPC TypeScript client](https://github.com/no-limit-nodes/yellowstone-grpc-typescript-client) and its [Academy walkthrough](https://nolimitnodes.com/academy/first-yellowstone-grpc-client-typescript).

## Learn more on NoLimitNodes Academy

- [Solana RPC code snippets](https://nolimitnodes.com/academy/snippets): the source page for this repo
- [What is a Solana RPC node?](https://nolimitnodes.com/academy/what-is-a-solana-rpc-node)
- [Slots, blocks and commitment levels, explained](https://nolimitnodes.com/academy/solana-slots-blocks-commitment-explained)
- [5 ways to get real-time Solana data, compared](https://nolimitnodes.com/academy/ways-to-get-real-time-solana-data-compared)
- [Your first Yellowstone gRPC client in TypeScript](https://nolimitnodes.com/academy/first-yellowstone-grpc-client-typescript)
- [Build a Solana new-pool alert bot](https://nolimitnodes.com/academy/build-new-pool-alert-bot-solana)
- [Practice quizzes](https://nolimitnodes.com/academy/practice): check what you learned in 60 seconds

## License

MIT
