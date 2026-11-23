#!/usr/bin/env bash
# Ask the same node for its processed, confirmed and finalized slot.
# Usage: ./curl/slots-by-commitment.sh
RPC="${NLN_RPC_URL:-https://api.mainnet-beta.solana.com}"

for c in processed confirmed finalized; do
  slot=$(curl "$RPC" -s -X POST -H "Content-Type: application/json" \
    -d '{"jsonrpc":"2.0","id":1,"method":"getSlot","params":[{"commitment":"'"$c"'"}]}' \
    | sed -E 's/.*"result":([0-9]+).*/\1/')
  printf '%-10s %s\n' "$c" "$slot"
done
