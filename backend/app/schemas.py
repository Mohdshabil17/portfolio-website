from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, field_validator


class ProjectOut(BaseModel):
    """Shape of a project returned by GET /projects."""

    id: int
    title: str
    description: str
    tech_stack: str
    github_url: Optional[str] = None
    live_url: Optional[str] = None
    created_at: datetime

    # Allows Pydantic to read data directly from SQLAlchemy model objects
    model_config = {"from_attributes": True}


class ContactCreate(BaseModel):
    """Validates incoming JSON data for POST /contact."""

    name: str
    email: EmailStr  # Automatically rejects invalid email formats
    message: str

    @field_validator("name", "message")
    @classmethod
    def must_not_be_empty(cls, value: str) -> str:
        # Strip whitespace and reject blank strings like "   "
        cleaned = value.strip()
        if not cleaned:
            raise ValueError("Field cannot be empty")
        return cleaned


class ContactOut(BaseModel):
    """Shape of the response returned after saving a contact message."""

    id: int
    name: str
    email: EmailStr
    message: str
    created_at: datetime

    model_config = {"from_attributes": True}
