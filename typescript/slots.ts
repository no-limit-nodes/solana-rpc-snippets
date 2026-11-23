// Compare slots across commitment levels: ask the same node for its
// processed, confirmed and finalized slot to see the gap between them.
// Usage: npx tsx typescript/slots.ts
import { rpc } from './rpc.js'

const getSlot = (commitment: 'processed' | 'confirmed' | 'finalized') =>
  rpc<number>('getSlot', [{ commitment }])

const [processed, confirmed, finalized] = await Promise.all([
  getSlot('processed'),
  getSlot('confirmed'),
  getSlot('finalized'),
])

console.log({ processed, confirmed, finalized, finalityGap: processed - finalized })
