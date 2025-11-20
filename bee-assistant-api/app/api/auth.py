from fastapi import APIRouter, Depends, Header
from sqlalchemy.orm import Session

from app.db import models
from app.db.database import get_db
from app.schemas.user import UserCreate, UserResponse, LoginRequest, Token
from app.services.user_service import register_user, authenticate_user, get_user_by_id
from app.core.security import decode_access_token
from app.core.exceptions import unauthorized


router = APIRouter(prefix="/auth", tags=["auth"])


def get_current_user(
    authorization: str | None = Header(default=None),
    db: Session = Depends(get_db),
):
    if not authorization or not authorization.lower().startswith("bearer "):
        raise unauthorized()
    token = authorization.split(" ", 1)[1]
    payload = decode_access_token(token)
    user_id = payload.get("sub")
    if not user_id:
        raise unauthorized()
    user = get_user_by_id(db, int(user_id))
    if not user:
        raise unauthorized()
    return user


@router.post("/register", response_model=UserResponse)
def register(payload: UserCreate, db: Session = Depends(get_db)):
    user = register_user(db, payload)
    return user


@router.post("/login", response_model=Token)
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    token = authenticate_user(db, payload.email, payload.password)
    return {"access_token": token, "token_type": "bearer"}


@router.get("/me", response_model=UserResponse)
def read_current_user(user: models.User = Depends(get_current_user)):
    return user




