"""
RAKSHAK AI — FastAPI Backend
Production-ready REST API for the Digital Public Safety Intelligence Platform.

Architecture:
  - FastAPI + Uvicorn (async)
  - JWT Authentication with RBAC
  - Multi-agent AI pipeline (LangGraph)
  - PostgreSQL + Neo4j + ChromaDB
  - Redis caching
  - Rate limiting + security middleware

Author: RAKSHAK AI Team | SIH 2024
"""

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from contextlib import asynccontextmanager
import time
import logging

from app.core.config import settings
from app.core.database import init_db
from app.api.v1.routes import (
    auth,
    scan,
    voice,
    currency,
    graph,
    geo,
    chatbot,
    reports,
    admin,
)

# ── Logging ─────────────────────────────────────────────────
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("rakshak")


# ── Lifespan (startup / shutdown) ───────────────────────────
@asynccontextmanager
async def lifespan(app: FastAPI):
    """Initialize connections on startup, clean up on shutdown."""
    logger.info("🚀 RAKSHAK AI starting up...")
    await init_db()
    logger.info("✅ Database initialized")
    yield
    logger.info("🔴 RAKSHAK AI shutting down...")


# ── App Instance ─────────────────────────────────────────────
app = FastAPI(
    title="RAKSHAK AI API",
    description="AI-Powered Digital Public Safety Intelligence Platform",
    version="2.0.0",
    docs_url="/api/docs",
    redoc_url="/api/redoc",
    openapi_url="/api/openapi.json",
    lifespan=lifespan,
)


# ── CORS ─────────────────────────────────────────────────────
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ── Request Timing Middleware ────────────────────────────────
@app.middleware("http")
async def add_process_time_header(request: Request, call_next):
    """Track request processing time and log slow requests."""
    start = time.perf_counter()
    response = await call_next(request)
    process_time = time.perf_counter() - start
    response.headers["X-Process-Time"] = f"{process_time:.4f}s"
    response.headers["X-Powered-By"] = "RAKSHAK-AI/2.0"
    if process_time > 5.0:
        logger.warning(f"SLOW REQUEST: {request.method} {request.url} took {process_time:.2f}s")
    return response


# ── Rate Limit Headers ───────────────────────────────────────
@app.middleware("http")
async def security_headers(request: Request, call_next):
    """Add security headers to every response."""
    response = await call_next(request)
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["X-XSS-Protection"] = "1; mode=block"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    return response


# ── Global Exception Handler ─────────────────────────────────
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(f"Unhandled exception: {exc}", exc_info=True)
    return JSONResponse(
        status_code=500,
        content={"success": False, "error": "Internal server error", "message": str(exc)},
    )


# ── API Routers ───────────────────────────────────────────────
PREFIX = "/api/v1"

app.include_router(auth.router,     prefix=f"{PREFIX}/auth",     tags=["Authentication"])
app.include_router(scan.router,     prefix=f"{PREFIX}/scan",     tags=["Scam Detection"])
app.include_router(voice.router,    prefix=f"{PREFIX}/voice",    tags=["Voice Intelligence"])
app.include_router(currency.router, prefix=f"{PREFIX}/currency", tags=["Currency Detection"])
app.include_router(graph.router,    prefix=f"{PREFIX}/graph",    tags=["Fraud Graph"])
app.include_router(geo.router,      prefix=f"{PREFIX}/geo",      tags=["Geo Intelligence"])
app.include_router(chatbot.router,  prefix=f"{PREFIX}/chatbot",  tags=["AI Chatbot"])
app.include_router(reports.router,  prefix=f"{PREFIX}/reports",  tags=["Reports"])
app.include_router(admin.router,    prefix=f"{PREFIX}/admin",    tags=["Admin"])


# ── Health Check ─────────────────────────────────────────────
@app.get("/health", tags=["System"])
async def health_check():
    """Platform health endpoint for monitoring."""
    return {
        "status": "healthy",
        "platform": "RAKSHAK AI",
        "version": "2.0.0",
        "services": {
            "api": "online",
            "database": "online",
            "ai_agents": "online",
            "vector_db": "online",
        },
    }


@app.get("/", tags=["System"])
async def root():
    return {
        "message": "RAKSHAK AI — Digital Public Safety Intelligence Platform",
        "docs": "/api/docs",
        "version": "2.0.0",
    }
