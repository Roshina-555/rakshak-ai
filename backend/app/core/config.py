"""
Core Configuration — RAKSHAK AI Backend
Loads settings from environment variables with sensible defaults.
Uses Pydantic Settings for validation and type safety.
"""

from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import List
import secrets


class Settings(BaseSettings):
    """Application settings loaded from .env file."""

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

    # ── App ─────────────────────────────────────────────────
    APP_NAME: str = "RAKSHAK AI"
    APP_VERSION: str = "2.0.0"
    DEBUG: bool = False
    SECRET_KEY: str = secrets.token_urlsafe(32)

    # ── JWT ──────────────────────────────────────────────────
    JWT_SECRET_KEY: str = secrets.token_urlsafe(64)
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    JWT_REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # ── Database ─────────────────────────────────────────────
    DATABASE_URL: str = "sqlite+aiosqlite:///./rakshak.db"  # Dev default
    NEO4J_URI: str = "neo4j+s://your-neo4j-aura-uri"
    NEO4J_USER: str = "neo4j"
    NEO4J_PASSWORD: str = "password"

    # ── Redis ─────────────────────────────────────────────────
    REDIS_URL: str = "redis://localhost:6379/0"
    CACHE_TTL_SECONDS: int = 300

    # ── AI Models ─────────────────────────────────────────────
    GROQ_API_KEY: str = ""                        # Llama 3 via Groq
    OPENAI_API_KEY: str = ""                      # Fallback
    HUGGINGFACE_TOKEN: str = ""
    LLM_MODEL: str = "llama-3.1-8b-instant"      # Groq model name
    EMBEDDING_MODEL: str = "BAAI/bge-small-en-v1.5"
    WHISPER_MODEL_SIZE: str = "small"             # tiny|small|medium|large

    # ── ChromaDB ──────────────────────────────────────────────
    CHROMA_PERSIST_DIR: str = "./data/chroma"
    CHROMA_COLLECTION: str = "rakshak_knowledge"

    # ── File Uploads ──────────────────────────────────────────
    UPLOAD_DIR: str = "./uploads"
    MAX_UPLOAD_SIZE_MB: int = 50
    ALLOWED_IMAGE_TYPES: List[str] = ["image/jpeg", "image/png", "image/webp"]
    ALLOWED_AUDIO_TYPES: List[str] = ["audio/mpeg", "audio/wav", "audio/ogg", "audio/flac"]
    ALLOWED_DOC_TYPES: List[str] = ["application/pdf", "text/plain"]

    # ── CORS ──────────────────────────────────────────────────
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "https://rakshak-ai.vercel.app",
    ]

    # ── Rate Limiting ─────────────────────────────────────────
    RATE_LIMIT_REQUESTS: int = 100
    RATE_LIMIT_WINDOW_SECONDS: int = 60

    # ── RBAC Roles ────────────────────────────────────────────
    ROLES: List[str] = ["citizen", "police", "cyber_cell", "rbi", "bank", "admin"]


settings = Settings()
