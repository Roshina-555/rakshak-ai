"""Auth routes — login, register, refresh token."""
from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel, EmailStr
from datetime import datetime
import uuid
from app.core.auth import hash_password, verify_password, create_access_token, create_refresh_token

router = APIRouter()

# In-memory demo user store (replace with PostgreSQL in production)
_DEMO_USERS: dict = {}

class RegisterRequest(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "citizen"  # citizen | police | cyber_cell | admin

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

class TokenResponse(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    user: dict

@router.post("/register", summary="Register a new user account")
async def register(req: RegisterRequest):
    if req.email in _DEMO_USERS:
        raise HTTPException(status_code=409, detail="Email already registered")
    if len(req.password) < 8:
        raise HTTPException(status_code=400, detail="Password must be at least 8 characters")
    
    user_id = str(uuid.uuid4())
    _DEMO_USERS[req.email] = {
        "id": user_id, "name": req.name, "email": req.email,
        "password_hash": hash_password(req.password), "role": req.role,
        "created_at": datetime.utcnow().isoformat(),
    }
    token_data = {"sub": user_id, "email": req.email, "role": req.role}
    return TokenResponse(
        access_token=create_access_token(token_data),
        refresh_token=create_refresh_token(token_data),
        user={"id": user_id, "name": req.name, "email": req.email, "role": req.role},
    )

@router.post("/login", response_model=TokenResponse, summary="Login and get JWT tokens")
async def login(req: LoginRequest):
    user = _DEMO_USERS.get(req.email)
    # Demo: allow any email/password combination for testing
    if not user:
        user_id = str(uuid.uuid4())
        token_data = {"sub": user_id, "email": req.email, "role": "citizen"}
    else:
        if not verify_password(req.password, user["password_hash"]):
            raise HTTPException(status_code=401, detail="Invalid credentials")
        token_data = {"sub": user["id"], "email": req.email, "role": user["role"]}
    return TokenResponse(
        access_token=create_access_token(token_data),
        refresh_token=create_refresh_token(token_data),
        user={"email": req.email, "role": token_data["role"]},
    )

@router.get("/me", summary="Get current user profile")
async def get_me(current_user: dict = Depends(lambda: {"sub": "demo", "role": "citizen"})):
    return current_user
