// Stream new slots over WebSocket (slotSubscribe), with a keep-alive request.
// Node 22+ ships a global WebSocket. Usage: node javascript/slot-subscribe.mjs
const WS_URL = process.env.NLN_WS_URL ?? 'wss://api.mainnet-beta.solana.com'
const ws = new WebSocket(WS_URL)

ws.onopen = () => {
  ws.send(JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'slotSubscribe' }))
  // Many providers close idle sockets; a cheap request keeps the line warm.
  setInterval(() => ws.send(JSON.stringify({ jsonrpc: '2.0', id: 2, method: 'getVersion' })), 30_000)
}

ws.onmessage = ({ data }) => {
  const msg = JSON.parse(data)
  if (msg.method === 'slotNotification') {
    const { slot, parent } = msg.params.result
    console.log(`slot ${slot} (parent ${parent})`)
  }
}

ws.onerror = (e) => console.error('socket error:', e.message ?? e)
ws.onclose = () => {
  console.log('closed: reconnect with backoff in production')
  process.exit(0)
}
