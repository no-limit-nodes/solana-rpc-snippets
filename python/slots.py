"""Compare processed, confirmed and finalized slots. Usage: python python/slots.py"""
from rpc import rpc

slots = {c: rpc("getSlot", [{"commitment": c}]) for c in ("processed", "confirmed", "finalized")}
slots["finality_gap"] = slots["processed"] - slots["finalized"]
print(slots)
