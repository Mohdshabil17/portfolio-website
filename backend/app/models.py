from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func
from app.database import Base


class Project(Base):
    """Represents a portfolio project stored in the 'projects' table."""

    __tablename__ = "projects"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(150), nullable=False)
    description = Column(Text, nullable=False)
    # Comma-separated technologies, e.g. "Python, FastAPI, React, PostgreSQL"
    tech_stack = Column(String(255), nullable=False)
    github_url = Column(String(255), nullable=True)
    live_url = Column(String(255), nullable=True)
    # Automatically set the timestamp on the database server when a row is inserted
    created_at = Column(DateTime(timezone=True), server_default=func.now())


class Message(Base):
    """Represents a contact form submission stored in the 'messages' table."""

    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False)
    email = Column(String(150), nullable=False)
    message = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
