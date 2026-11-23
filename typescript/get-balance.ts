// Check a wallet balance in SOL.
// Usage: npx tsx typescript/get-balance.ts [ADDRESS]
import { rpc } from './rpc.js'

const address = process.argv[2] ?? 'vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg'
const { context, value } = await rpc<{ context: { slot: number }; value: number }>('getBalance', [address])
console.log(`${address}: ${value / 1e9} SOL (slot ${context.slot})`)
