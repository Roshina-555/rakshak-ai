"""Graph, geo, chatbot, reports, admin API routes."""
# graph.py
from fastapi import APIRouter, Depends
from app.core.auth import get_current_user
router = APIRouter()

@router.get("/nodes", summary="Get all fraud graph nodes")
async def get_nodes(limit: int = 100, current_user: dict = Depends(get_current_user)):
    """Neo4j: MATCH (n) RETURN n LIMIT $limit"""
    return {"nodes": [
        {"id": "S1", "label": "Ring Leader", "type": "suspect", "riskScore": 96},
        {"id": "P1", "label": "+91-98765-43210", "type": "phone"},
        {"id": "U1", "label": "UPI: fraud@ybl", "type": "upi"},
        {"id": "B1", "label": "Bank XXXX-4821", "type": "bank"},
    ], "total": 4}

@router.get("/relationships", summary="Get fraud graph relationships")
async def get_relationships(current_user: dict = Depends(get_current_user)):
    return {"edges": [
        {"from": "S1", "to": "P1", "type": "USES"},
        {"from": "P1", "to": "U1", "type": "LINKED"},
        {"from": "U1", "to": "B1", "type": "TRANSFERS_TO"},
    ], "total": 3}

@router.get("/rings", summary="Detect fraud rings using graph algorithms")
async def detect_fraud_rings(current_user: dict = Depends(get_current_user)):
    return {"rings_detected": 1, "rings": [
        {"ring_id": "RING-001", "members": ["S1", "P1", "U1", "B1"], "estimated_fraud_amount": "₹24.8 Lakhs", "risk_score": 96}
    ]}
