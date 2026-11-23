"""List a wallet's recent transactions and flag the failed ones.

Usage: python python/history.py [ADDRESS]
"""
import sys
from datetime import datetime, timezone

from rpc import rpc

ADDRESS = sys.argv[1] if len(sys.argv) > 1 else "vines1vzrYbzLMRdu58ou5XTby4qAqVRLmqo36NKPTg"

for tx in rpc("getSignaturesForAddress", [ADDRESS, {"limit": 20, "commitment": "confirmed"}]):
    status = "FAILED" if tx["err"] else "ok"
    when = datetime.fromtimestamp(tx["blockTime"], timezone.utc).isoformat() if tx["blockTime"] else "-"
    print(tx["slot"], when, status, tx["signature"][:16] + "…")
