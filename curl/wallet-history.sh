#!/usr/bin/env bash
# List the 20 most recent transaction signatures for an address.
# Usage: ./curl/wallet-history.sh [ADDRESS]
RPC="${NLN_RPC_URL:-https://api.mainnet-beta.solana.com}"
ADDRESS="${1:-vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg}"

curl "$RPC" -s -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "getSignaturesForAddress",
    "params": ["'"$ADDRESS"'", {"limit": 20, "commitment": "confirmed"}]
  }'
echo
