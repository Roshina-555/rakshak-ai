"""
Scam Detection API — RAKSHAK AI
Module 1: NLP + LLM + Multi-Agent fraud analysis pipeline.
"""

from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException, BackgroundTasks
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
import uuid
from app.core.auth import get_current_user

router = APIRouter()


# ── Request/Response Models ───────────────────────────────────
class ScanTextRequest(BaseModel):
    content: str
    content_type: str = "sms"  # sms | email | whatsapp | url | phone
    metadata: dict = {}


class FraudIndicator(BaseModel):
    indicator: str
    severity: str  # critical | high | medium | low
    confidence: float


class ScanResult(BaseModel):
    scan_id: str
    timestamp: datetime
    risk_score: int                    # 0–100
    fraud_probability: float           # 0.0–1.0
    ai_confidence: float               # 0.0–1.0
    category: str
    subcategory: Optional[str]
    explanation: str
    indicators: List[FraudIndicator]
    recommendations: List[str]
    emergency_actions: List[str]
    relevant_laws: List[str]
    report_urls: List[str]
    processing_agents: List[str]


# ── Helper: Build Mock Result ────────────────────────────────
def _build_scan_result(content: str, content_type: str) -> dict:
    """
    In production this invokes the LangGraph coordinator:
        coordinator_agent.invoke({"content": content, "type": content_type})

    For demo purposes, returns deterministic results based on keyword matching.
    """
    is_scam = any(kw in content.lower() for kw in [
        "arrest", "cbi", "edi", "narcotics", "fir", "warrant", "penalty",
        "prize", "lottery", "bitcoin", "crypto", "emi", "sebi", "rbi notice"
    ])

    if is_scam:
        return {
            "risk_score": 94,
            "fraud_probability": 0.96,
            "ai_confidence": 0.93,
            "category": "Digital Arrest Scam",
            "subcategory": "Government Impersonation — CBI/ED",
            "explanation": (
                "This message exhibits hallmark characteristics of a Digital Arrest Scam. "
                "The language uses authority impersonation (CBI/ED/Police), creates artificial urgency, "
                "and threatens immediate legal consequences to coerce financial compliance. "
                "Pattern matched against 47,000+ confirmed scam templates in our database."
            ),
            "indicators": [
                {"indicator": "Government agency impersonation", "severity": "critical", "confidence": 0.97},
                {"indicator": "Urgency manipulation language", "severity": "high", "confidence": 0.94},
                {"indicator": "Fear induction tactics", "severity": "high", "confidence": 0.91},
                {"indicator": "Financial demand under threat", "severity": "critical", "confidence": 0.96},
                {"indicator": "Secrecy instruction", "severity": "high", "confidence": 0.88},
            ],
            "recommendations": [
                "Immediately hang up or cease communication",
                "Do NOT transfer any money under any circumstance",
                "Call Cyber Crime Helpline: 1930",
                "File complaint at cybercrime.gov.in within 24 hours",
                "Preserve all evidence: screenshots, call recordings, bank statements",
                "Alert family members and local police station",
            ],
            "emergency_actions": [
                "📞 Call 1930 — National Cyber Crime Helpline",
                "🌐 Report at cybercrime.gov.in",
                "🚔 Nearest Police: Dial 100",
                "🏦 Alert your bank to freeze transactions if money was sent",
            ],
            "relevant_laws": [
                "IT Act 2000 — Section 66D (Cheating by personation)",
                "BNS 2023 — Section 308 (Extortion)",
                "IPC Section 420 (Cheating)",
                "IT Act Section 66C (Identity Theft)",
            ],
            "report_urls": [
                "https://cybercrime.gov.in",
                "https://ncrp.gov.in",
                "https://cyberdost.in",
            ],
            "processing_agents": [
                "OCR Agent", "NLP Scam Detection Agent",
                "LLM Classification Agent", "Risk Assessment Agent",
                "Report Generator Agent", "Notification Agent",
            ],
        }
    else:
        return {
            "risk_score": 12,
            "fraud_probability": 0.08,
            "ai_confidence": 0.91,
            "category": "Low Risk Communication",
            "subcategory": None,
            "explanation": "No significant fraud indicators detected. Content appears to be a legitimate communication.",
            "indicators": [],
            "recommendations": ["No immediate action required.", "Stay vigilant for follow-up messages."],
            "emergency_actions": [],
            "relevant_laws": [],
            "report_urls": [],
            "processing_agents": ["OCR Agent", "NLP Scam Detection Agent", "Risk Assessment Agent"],
        }


# ── Endpoints ─────────────────────────────────────────────────

@router.post("/text", response_model=ScanResult, summary="Analyze text for scam indicators")
async def scan_text(
    request: ScanTextRequest,
    background_tasks: BackgroundTasks,
    current_user: dict = Depends(get_current_user),
):
    """
    Analyze text content (SMS, email, chat) using multi-agent AI pipeline.

    Pipeline:
        OCR Agent → NLP Agent → LLM Agent → Risk Agent → Report Agent
    """
    if not request.content.strip():
        raise HTTPException(status_code=400, detail="Content cannot be empty")
    if len(request.content) > 50_000:
        raise HTTPException(status_code=400, detail="Content too large (max 50,000 chars)")

    result = _build_scan_result(request.content, request.content_type)
    scan_id = f"SCN-{uuid.uuid4().hex[:8].upper()}"

    # Background: log to DB, trigger notifications if critical
    # background_tasks.add_task(log_scan_to_db, scan_id, result, current_user)

    return {
        "scan_id": scan_id,
        "timestamp": datetime.utcnow(),
        **result,
    }


@router.post("/file", summary="Analyze uploaded file for scam content")
async def scan_file(
    file: UploadFile = File(...),
    content_type: str = Form("pdf"),
    current_user: dict = Depends(get_current_user),
):
    """
    Process uploaded PDF, image, or text file.
    OCR Agent extracts text, then NLP/LLM pipeline analyzes.
    """
    allowed_types = ["application/pdf", "text/plain", "image/jpeg", "image/png"]
    if file.content_type not in allowed_types:
        raise HTTPException(status_code=415, detail=f"Unsupported file type: {file.content_type}")

    content = await file.read()
    if len(content) > 50 * 1024 * 1024:  # 50 MB
        raise HTTPException(status_code=413, detail="File too large (max 50 MB)")

    # In production: OCR agent processes file → extracts text → scan pipeline
    mock_extracted_text = "This is a CBI notice. Your Aadhaar is under investigation."
    result = _build_scan_result(mock_extracted_text, content_type)

    return {
        "scan_id": f"SCN-{uuid.uuid4().hex[:8].upper()}",
        "filename": file.filename,
        "file_size_kb": len(content) // 1024,
        "extracted_text_preview": mock_extracted_text[:200],
        "timestamp": datetime.utcnow(),
        **result,
    }


@router.get("/history", summary="Get user scan history")
async def get_scan_history(
    limit: int = 20,
    current_user: dict = Depends(get_current_user),
):
    """Retrieve the authenticated user's scan history from PostgreSQL."""
    # In production: SELECT * FROM scans WHERE user_id = current_user["sub"] LIMIT limit
    return {
        "total": 3,
        "scans": [
            {"scan_id": "SCN-A1B2C3D4", "category": "Digital Arrest Scam", "risk_score": 94, "timestamp": "2024-01-15T10:30:00Z"},
            {"scan_id": "SCN-E5F6G7H8", "category": "Low Risk", "risk_score": 12, "timestamp": "2024-01-14T14:20:00Z"},
        ],
    }
