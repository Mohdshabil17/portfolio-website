import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routes import projects, contact

# Load environment variables from .env
load_dotenv()

# Create database tables automatically if they do not exist yet
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Mohammed Shabil Portfolio API")

# Read allowed frontend URLs from .env (comma-separated)
raw_origins = os.getenv(
    "ALLOWED_ORIGINS",
    "http://localhost:5173,http://127.0.0.1:5173",
)
allowed_origins = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
for local_origin in ("http://localhost:5173", "http://127.0.0.1:5173"):
    if local_origin not in allowed_origins:
        allowed_origins.append(local_origin)

# Enable CORS so the React app running on another port/domain can call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register route modules
app.include_router(projects.router)
app.include_router(contact.router)


@app.get("/health", tags=["Health"])
def health_check():
    """Simple endpoint to verify the API server is running."""
    return {"status": "ok"}
