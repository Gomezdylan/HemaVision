from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from backend.app.database.user_queries import get_user_by_email
from backend.app.authentication.passwords import verify_password
from backend.app.authentication.tokens import create_access_token

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

#Login Endpoint
@router.post("")
def login(request: LoginRequest):

    user = get_user_by_email(request.email)

    if user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        request.password,
        user["password_hash"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(user["id"])

    return {
        "message": "Credentials Verified",
        "access_token": access_token,
        "token_type": "bearer"
    }