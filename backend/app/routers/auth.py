from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from backend.app.database.user_queries import get_user_by_email
from backend.app.authentication.security import verify_password

import sqlite3

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

@router.post("")
def login(request: LoginRequest):

    user = get_user_by_email(request.email)

    if user is None:
        raise HTTPException(
            status_code=401,
            detail = "Invalid email or password"
        )
    if not verify_password(request.password, user["password_hash"]):
        raise HTTPException(
            status_code=401,
            detail = "Invalid email or password"
        )
    return{"message": "Credentials Verified"}
