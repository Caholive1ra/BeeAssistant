from datetime import datetime
from typing import List

from sqlalchemy.orm import Session
from sqlalchemy import select

from app.db import models
from app.core.exceptions import not_found, forbidden


def create_conversation(db: Session, user_id: int, title: str | None = None) -> models.Conversation:
    conversation = models.Conversation(user_id=user_id, title=title)
    db.add(conversation)
    db.flush()
    db.refresh(conversation)
    return conversation


def list_user_conversations(db: Session, user_id: int) -> List[models.Conversation]:
    stmt = select(models.Conversation).where(models.Conversation.user_id == user_id).order_by(models.Conversation.updated_at.desc())
    return list(db.execute(stmt).scalars().all())


def add_message(db: Session, user_id: int, conversation_id: int, content: str) -> models.Message:
    convo = db.get(models.Conversation, conversation_id)
    if not convo:
        raise not_found("Conversa não encontrada")
    if convo.user_id != user_id:
        raise forbidden("Sem acesso à conversa")

    message = models.Message(conversation_id=conversation_id, sender="USER", content=content)
    db.add(message)
    convo.updated_at = datetime.utcnow()
    db.flush()
    db.refresh(message)
    return message


def get_conversation_messages(db: Session, user_id: int, conversation_id: int) -> models.Conversation:
    convo = db.get(models.Conversation, conversation_id)
    if not convo:
        raise not_found("Conversa não encontrada")
    if convo.user_id != user_id:
        raise forbidden("Sem acesso à conversa")
    # Accessing convo.messages will load messages because of relationship
    _ = convo.messages  # ensure relationship is touched
    return convo




