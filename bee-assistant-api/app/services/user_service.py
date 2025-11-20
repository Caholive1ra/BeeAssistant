from sqlalchemy.orm import Session
from sqlalchemy import select

from app.db import models
from app.schemas.user import UserCreate
from app.core.security import hash_password, verify_password, create_access_token
from app.core.exceptions import bad_request, unauthorized


def register_user(db: Session, payload: UserCreate) -> models.User:
    existing = db.execute(select(models.User).where(models.User.email == payload.email)).scalar_one_or_none()
    if existing:
        raise bad_request("Email já registrado")

    user = models.User(
        email=payload.email,
        password_hash=hash_password(payload.password),
    )
    db.add(user)
    db.flush()
    db.refresh(user)
    return user


def authenticate_user(db: Session, email: str, password: str) -> str:
    user = db.execute(select(models.User).where(models.User.email == email)).scalar_one_or_none()
    if not user or not verify_password(password, user.password_hash):
        raise unauthorized("Credenciais inválidas")
    token = create_access_token(subject=str(user.id))
    return token


def get_user_by_id(db: Session, user_id: int) -> models.User | None:
    return db.get(models.User, user_id)


def update_user_email(
    db: Session,
    user: models.User,
    *,
    new_email: str,
    current_password: str,
) -> models.User:
    if not verify_password(current_password, user.password_hash):
        raise unauthorized("Senha atual inválida")

    existing = db.execute(select(models.User).where(models.User.email == new_email)).scalar_one_or_none()
    if existing and existing.id != user.id:
        raise bad_request("Email já está em uso")

    user.email = new_email
    db.add(user)
    db.flush()
    db.refresh(user)
    return user


