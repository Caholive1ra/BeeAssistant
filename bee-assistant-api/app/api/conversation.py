from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from typing import List

from app.db.database import get_db
from app.schemas.chat import ConversationResponse, MessageCreate, MessageResponse, ConversationWithMessages
from app.services.chat_service import create_conversation, list_user_conversations, add_message, get_conversation_messages
from app.core.exceptions import unauthorized
from app.core.security import decode_access_token


router = APIRouter(prefix="/conversations", tags=["conversations"])


def get_current_user_id(authorization: str | None = None) -> int:
    if not authorization or not authorization.lower().startswith("bearer "):
        raise unauthorized()
    token = authorization.split(" ", 1)[1]
    payload = decode_access_token(token)
    return int(payload.get("sub"))


@router.post("/", response_model=ConversationResponse)
def start_conversation(
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id),
):
    convo = create_conversation(db, user_id=user_id)
    return convo


@router.post("/{conversation_id}/messages", response_model=MessageResponse)
def post_message(
    conversation_id: int,
    payload: MessageCreate,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id),
):
    msg = add_message(db, user_id=user_id, conversation_id=conversation_id, content=payload.content)
    return msg


@router.get("/user", response_model=List[ConversationResponse])
def list_my_conversations(
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id),
):
    return list_user_conversations(db, user_id=user_id)


@router.get("/{conversation_id}", response_model=ConversationWithMessages)
def get_conversation(
    conversation_id: int,
    db: Session = Depends(get_db),
    user_id: int = Depends(get_current_user_id),
):
    return get_conversation_messages(db, user_id=user_id, conversation_id=conversation_id)




