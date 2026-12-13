import sys
from app.database import SessionLocal, engine, Base
from app.models import Project

# Ensure tables exist before inserting seed data
Base.metadata.create_all(bind=engine)

REAL_PROJECTS = [
    {
        "title": "Smart Parking Advisor",
        "description": (
            "A 4-agent pipeline (Sensor, Analyzer, Planner, Notifier) using the Model Context Protocol "
            "in Python/FastAPI, with automatic rerouting when a recommended lot fills up. Includes a "
            "FastAPI gateway and a React + TypeScript dashboard for live lot status, parking requests "
            "and notifications. Fixed a state-persistence bug by moving to JSON-file-backed storage."
        ),
        "tech_stack": "Python, FastAPI, MCP, React, TypeScript",
        "github_url": "https://github.com/Mohdshabil17/smart-parking-mcp-agents",
        "live_url": None,
    },
    {
        "title": "Corporate Equipment Rental Platform",
        "description": (
            "A full-stack equipment rental and logistics website with React.js (React Router, Axios, "
            "Framer Motion) and a FastAPI + PostgreSQL backend using SQLAlchemy and JWT authentication."
        ),
        "tech_stack": "React, FastAPI, PostgreSQL, SQLAlchemy, JWT",
        "github_url": "https://github.com/Mohdshabil17/JM-Rentals-clone",
        "live_url": None,
    },
    {
        "title": "Casa Luxe Dubai",
        "description": (
            "Website, lead capture system, and protected admin dashboard for Casa Luxe, a custom and "
            "ready-made curtains and sofas business in Dubai. Built with TypeScript and Supabase for "
            "lead storage, photo uploads, and admin management."
        ),
        "tech_stack": "TypeScript, JavaScript, CSS, Supabase",
        "github_url": "https://github.com/Mohdshabil17/casa-luxe",
        "live_url": None,
    },
    {
        "title": "EduAssess",
        "description": (
            "An assignment and grading platform (final-year academic project) built with React (Vite), "
            "Node.js, Express.js and MySQL, with JWT and bcrypt authentication."
        ),
        "tech_stack": "React, Node.js, Express, MySQL, JWT",
        "github_url": None,
        "live_url": None,
    },
]


def seed_projects(reset: bool = False):
    """Upsert portfolio projects safely so running seed.py multiple times never creates duplicates."""
    db = SessionLocal()
    try:
        if reset:
            db.query(Project).delete()
            db.commit()

        added = 0
        updated = 0
        for item in REAL_PROJECTS:
            existing = db.query(Project).filter(Project.title == item["title"]).first()
            if existing:
                existing.description = item["description"]
                existing.tech_stack = item["tech_stack"]
                existing.github_url = item["github_url"]
                existing.live_url = item["live_url"]
                updated += 1
            else:
                db.add(Project(**item))
                added += 1

        db.commit()
        print(f"Seed complete: {added} added, {updated} updated (no duplicates).")
    finally:
        db.close()


if __name__ == "__main__":
    use_reset = "--reset" in sys.argv
    seed_projects(reset=use_reset)
