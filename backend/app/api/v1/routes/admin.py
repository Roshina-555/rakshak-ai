"""Admin dashboard API — police/admin only."""
from fastapi import APIRouter, Depends
from app.core.auth import require_role
router = APIRouter()

@router.get("/stats", summary="Platform-wide statistics")
async def get_stats(current_user: dict = Depends(require_role("police", "cyber_cell", "admin"))):
    return {
        "total_complaints": 12847, "active_investigations": 2341,
        "fraud_rings_detected": 187, "citizens_alerted": 94230,
        "arrests_this_week": 94, "counterfeit_notes_seized": 4821,
    }

@router.get("/alerts", summary="Live intelligence alerts feed")
async def get_alerts(current_user: dict = Depends(require_role("police", "cyber_cell", "admin"))):
    return {"alerts": [
        {"id": "ALT-001", "type": "Digital Arrest Cluster", "location": "Mumbai", "severity": "CRITICAL", "time": "2m ago"},
        {"id": "ALT-002", "type": "Voice Cloning Campaign", "location": "Delhi NCR", "severity": "HIGH", "time": "6m ago"},
    ]}

@router.get("/agents/status", summary="Multi-agent system status")
async def agent_status(current_user: dict = Depends(require_role("admin"))):
    return {"agents": [
        {"name": "OCR Agent", "status": "online", "tasks_processed": 18420},
        {"name": "NLP Scam Agent", "status": "online", "tasks_processed": 42310},
        {"name": "Speech Analysis Agent", "status": "online", "tasks_processed": 8920},
        {"name": "Vision Agent", "status": "online", "tasks_processed": 6730},
        {"name": "Graph Intelligence Agent", "status": "warning", "tasks_processed": 2410},
        {"name": "Geo Intelligence Agent", "status": "online", "tasks_processed": 11200},
        {"name": "RAG Knowledge Agent", "status": "online", "tasks_processed": 56040},
        {"name": "Risk Assessment Agent", "status": "online", "tasks_processed": 89210},
        {"name": "Report Generator Agent", "status": "online", "tasks_processed": 4320},
        {"name": "Notification Agent", "status": "online", "tasks_processed": 210430},
    ], "coordinator": {"status": "active", "framework": "LangGraph"}}
