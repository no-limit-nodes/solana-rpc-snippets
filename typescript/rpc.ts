// Tiny JSON-RPC helper shared by the TypeScript snippets. Node 20+, no dependencies.
export const RPC = process.env.NLN_RPC_URL ?? 'https://api.mainnet-beta.solana.com'

export async function rpc<T>(method: string, params: unknown[] = []): Promise<T> {
  const res = await fetch(RPC, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  const body = (await res.json()) as { result?: T; error?: { code: number; message: string } }
  if (body.error) throw new Error(`${method}: ${body.error.code} ${body.error.message}`)
  return body.result as T
}
