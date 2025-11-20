from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.auth import get_current_user
from app.db import models
from app.db.database import get_db
from app.schemas.user import UserResponse, EmailUpdateRequest
from app.services.user_service import update_user_email


router = APIRouter(prefix="/users", tags=["users"])


@router.patch("/me/email", response_model=UserResponse)
def change_email(
    payload: EmailUpdateRequest,
    db: Session = Depends(get_db),
    user: models.User = Depends(get_current_user),
):
    updated_user = update_user_email(
        db,
        user,
        new_email=payload.email,
        current_password=payload.current_password,
    )
    return updated_user
