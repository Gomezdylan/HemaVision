import jwt

from fastapi import Depends, HTTPException
from fastapi.security import  HTTPBearer, HTTPAuthorizationCredentials

from backend.app.authentication.tokens import decode_access_token
from backend.app.database.user_queries import get_user_by_id

bearer_scheme = HTTPBearer(auto_error=False)

# Gets current user for HTTP autherization
def get_current_user(credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme)):

    unauthorized = HTTPException(
        status_code=401,
        detail="Invalid or expired credentials",
        headers={"WWW-Authenticate": "Bearer"}
    )

    if credentials is None:
        raise unauthorized

    try:
        payload = decode_access_token(
            credentials.credentials
        )

        user_id = int(payload["sub"])

    except (jwt.InvalidTokenError, ValueError, TypeError):
        raise unauthorized

    user = get_user_by_id(user_id)

    if user is None:
        raise unauthorized

    return {
        "id": user["id"],
        "email": user["email"],
        "role": user["role"]
    }

#Requires admin for access
def require_admin(
    current_user = Depends(get_current_user)
):

    if current_user["role"] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Administrator access required"
        )

    return current_user