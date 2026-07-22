"""Geo Intelligence API."""
from fastapi import APIRouter, Depends
from app.core.auth import get_current_user
router = APIRouter()

@router.get("/hotspots", summary="Get fraud hotspot data")
async def get_hotspots(state: str = None, current_user: dict = Depends(get_current_user)):
    hotspots = [
        {"id": 1, "city": "Mumbai", "state": "Maharashtra", "lat": 19.076, "lng": 72.877, "cases": 2841, "risk_score": 96, "primary_fraud": "Digital Arrest"},
        {"id": 2, "city": "Delhi", "state": "Delhi NCR", "lat": 28.613, "lng": 77.209, "cases": 2214, "risk_score": 91, "primary_fraud": "Phishing"},
        {"id": 3, "city": "Hyderabad", "state": "Telangana", "lat": 17.385, "lng": 78.487, "cases": 1923, "risk_score": 84, "primary_fraud": "UPI Fraud"},
    ]
    if state:
        hotspots = [h for h in hotspots if h["state"].lower() == state.lower()]
    return {"hotspots": hotspots, "total": len(hotspots)}

@router.get("/district-risk", summary="Get district-level risk scores")
async def district_risk(state: str = "Maharashtra", current_user: dict = Depends(get_current_user)):
    return {"state": state, "districts": [
        {"name": "Mumbai City", "risk_score": 96, "cases": 1841},
        {"name": "Pune", "risk_score": 72, "cases": 987},
        {"name": "Thane", "risk_score": 68, "cases": 743},
    ]}

@router.get("/cyber-cells", summary="Get nearest cyber crime cells")
async def cyber_cells(lat: float = 19.076, lng: float = 72.877, current_user: dict = Depends(get_current_user)):
    return {"cells": [
        {"name": "Mumbai Cyber Cell", "address": "Commissioner Office, CST", "phone": "022-22621855", "distance_km": 2.3},
        {"name": "Thane Cyber Cell", "address": "SP Office, Thane", "phone": "022-25347000", "distance_km": 18.7},
    ]}
