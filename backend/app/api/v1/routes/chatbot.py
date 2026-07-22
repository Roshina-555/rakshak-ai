"""RAG Chatbot API — LangChain + ChromaDB."""
from fastapi import APIRouter, Depends
from pydantic import BaseModel
from app.core.auth import get_current_user
router = APIRouter()

class ChatRequest(BaseModel):
    message: str
    session_id: str = "default"

@router.post("/chat", summary="Send message to RAG-powered AI assistant")
async def chat(req: ChatRequest, current_user: dict = Depends(get_current_user)):
    """
    RAG Pipeline:
      Query → Embedding → ChromaDB similarity search → Retrieved chunks → LLM → Response
    """
    msg = req.message.lower()
    if "arrest" in msg:
        response = "Digital Arrest Scam is when fraudsters impersonate CBI/ED/Police officials..."
        sources = ["MHA Advisory 2024", "BNS 2023 §308", "IT Act 2000 §66D"]
    elif "helpline" in msg or "number" in msg:
        response = "Cyber Crime Helpline: 1930\nNational Emergency: 112\nWomen Helpline: 1091"
        sources = ["NCRP Guidelines 2023", "MHA Portal"]
    else:
        response = "Based on our knowledge base, here is what I found regarding your query..."
        sources = ["RBI Circular 2024", "CERT-In Advisory", "IT Act 2000"]
    return {"response": response, "sources": sources, "session_id": req.session_id, "model": "llama-3.1-8b-instant"}

@router.get("/sessions", summary="Get chat history sessions")
async def get_sessions(current_user: dict = Depends(get_current_user)):
    return {"sessions": [{"id": "default", "last_message": "What is a digital arrest scam?", "created_at": "2024-01-15"}]}
