from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Literal

from backend.app.database.user_queries import create_user, get_user_by_email
from backend.app.authentication.passwords import hash_password, verify_password

import sqlite3

router = APIRouter()

class CreateUserRequest(BaseModel):
    email:str
    password:str
    role: Literal["admin", "developer", "pathologist"]

#Create User
@router.post("")
def add_user(request: CreateUserRequest):
    if "@" not in request.email:
        raise HTTPException(status_code=422, detail = "Invalid email address")
    
    password_hash = hash_password(request.password)

    try:
        user_id = create_user(
            request.email,
            password_hash,
            request.role
        )
    except sqlite3.IntegrityError:
        raise HTTPException(
            status_code=409,
            detail="Email already exists"
        )
    return{
        "id": user_id,
        "email": request.email,
        "role": request.role
    }