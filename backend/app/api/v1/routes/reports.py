"""Reports and Admin API routes."""
from fastapi import APIRouter, Depends
from datetime import datetime
from app.core.auth import get_current_user, require_role
router = APIRouter()

@router.get("/generate/{scan_id}", summary="Generate PDF report for a scan")
async def generate_report(scan_id: str, current_user: dict = Depends(get_current_user)):
    return {"report_id": f"RPT-{scan_id}", "status": "generated", "download_url": f"/api/v1/reports/download/{scan_id}.pdf", "generated_at": datetime.utcnow()}

@router.get("/list", summary="List all reports for the current user")
async def list_reports(current_user: dict = Depends(get_current_user)):
    return {"reports": [{"id": "RPT-A1B2C3D4", "type": "Scam Scan", "created_at": "2024-01-15T10:30:00Z"}]}
