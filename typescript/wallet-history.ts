// List a wallet's recent transactions and flag the failed ones.
// Usage: npx tsx typescript/wallet-history.ts [ADDRESS]
import { rpc } from './rpc.js'

type Sig = { signature: string; slot: number; blockTime: number | null; err: unknown }

const address = process.argv[2] ?? 'vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg'
const sigs = await rpc<Sig[]>('getSignaturesForAddress', [address, { limit: 20, commitment: 'confirmed' }])

for (const tx of sigs) {
  const when = tx.blockTime ? new Date(tx.blockTime * 1000).toISOString() : '-'
  console.log(tx.slot, when, tx.err ? 'FAILED' : 'ok', tx.signature.slice(0, 16) + '…')
}
