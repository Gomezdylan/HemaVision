from fastapi import APIRouter, HTTPException, Depends
from typing import Literal
from pydantic import BaseModel
from backend.app.database.queries import get_runs, update_review
from backend.app.authentication.dependencies import get_current_user

router = APIRouter()

class ReviewRequest(BaseModel):
    review: Literal["accept", "reject"]
    comments: str | None = None


# Fetch runs
@router.get("")
def list_runs(current_user: dict = Depends(get_current_user)):
    return get_runs(user_id=current_user["id"])


# Review Endpoint
@router.patch("/{run_id}/review")
def review_run(run_id: int, data: ReviewRequest, current_user: dict = Depends(get_current_user)):
    updated = update_review(
        run_id=run_id,
        user_id=current_user["id"],
        review=data.review,
        comments=data.comments
    )

    if not updated:
        raise HTTPException(
            status_code=404,
            detail="Run not found"
        )

    return {
        "run_id": run_id,
        "review": data.review,
        "comments": data.comments,
        "message": "Review Saved Successfully"
    }