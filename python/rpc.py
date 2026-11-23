"""Tiny JSON-RPC helper shared by the Python snippets (standard library only)."""
import json
import os
import urllib.request

RPC = os.environ.get("NLN_RPC_URL", "https://api.mainnet-beta.solana.com")


def rpc(method, params=None):
    body = json.dumps({"jsonrpc": "2.0", "id": 1, "method": method, "params": params or []}).encode()
    req = urllib.request.Request(RPC, data=body, headers={"Content-Type": "application/json"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        out = json.load(resp)
    if "error" in out:
        raise RuntimeError(f"{method}: {out['error']}")
    return out["result"]
