from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Message
from app.schemas import ContactCreate, ContactOut

router = APIRouter(tags=["Contact"])


@router.post("/contact", response_model=ContactOut, status_code=status.HTTP_201_CREATED)
def create_contact_message(payload: ContactCreate, db: Session = Depends(get_db)):
    """Validate and save a contact form message to PostgreSQL."""
    # Create a new SQLAlchemy Message object from validated input
    new_message = Message(
        name=payload.name,
        email=payload.email,
        message=payload.message,
    )
    db.add(new_message)       # Stage the insert
    db.commit()               # Save to PostgreSQL
    db.refresh(new_message)   # Reload to get the generated id and created_at
    return new_message
