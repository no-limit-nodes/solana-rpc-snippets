"""Check a wallet balance in SOL. Usage: python python/get_balance.py [ADDRESS]"""
import sys

from rpc import rpc

address = sys.argv[1] if len(sys.argv) > 1 else "vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg"
res = rpc("getBalance", [address])
print(f"{address}: {res['value'] / 1e9} SOL (slot {res['context']['slot']})")
