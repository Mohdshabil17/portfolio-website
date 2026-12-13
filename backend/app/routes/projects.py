from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models import Project
from app.schemas import ProjectOut

router = APIRouter(tags=["Projects"])


@router.get("/projects", response_model=List[ProjectOut])
def get_projects(db: Session = Depends(get_db)):
    """Fetch all projects from PostgreSQL, newest first."""
    return db.query(Project).order_by(Project.created_at.desc()).all()
