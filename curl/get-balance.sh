#!/usr/bin/env bash
# Check a wallet balance. Returns lamports; divide by 1e9 for SOL.
# Usage: ./curl/get-balance.sh [ADDRESS]
RPC="${NLN_RPC_URL:-https://api.mainnet-beta.solana.com}"
ADDRESS="${1:-vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg}"

curl "$RPC" -s -X POST \
  -H "Content-Type: application/json" \
  -d '{
    "jsonrpc": "2.0",
    "id": 1,
    "method": "getBalance",
    "params": ["'"$ADDRESS"'"]
  }'
echo
# → {"jsonrpc":"2.0","result":{"context":{"slot":...},"value":<lamports>},"id":1}
