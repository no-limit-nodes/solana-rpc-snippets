"""Stream new slots over WebSocket (slotSubscribe).

Needs: pip install websockets
Usage: python python/slot_subscribe.py
"""
import asyncio
import json
import os

import websockets

WS_URL = os.environ.get("NLN_WS_URL", "wss://api.mainnet-beta.solana.com")


async def main():
    # ping_interval keeps the socket warm so idle proxies do not close it.
    async with websockets.connect(WS_URL, ping_interval=20) as ws:
        await ws.send(json.dumps({"jsonrpc": "2.0", "id": 1, "method": "slotSubscribe"}))
        async for raw in ws:
            msg = json.loads(raw)
            if msg.get("method") == "slotNotification":
                r = msg["params"]["result"]
                print(f"slot {r['slot']} (parent {r['parent']})")


if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
