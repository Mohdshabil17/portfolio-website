import os
import ssl
from urllib.parse import urlparse, parse_qs, urlencode, urlunparse
from dotenv import load_dotenv
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# Load environment variables from the .env file into os.environ
load_dotenv()

# Read the PostgreSQL connection string from .env
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL is not set. Check your .env file.")

# Parse URL so we can normalize the driver and SSL settings cleanly
parsed = urlparse(DATABASE_URL)
query_params = parse_qs(parsed.query)
needs_ssl = query_params.get("sslmode", [""])[0] in ("require", "verify-ca", "verify-full")

# Remove query params that pg8000 does not accept in the URL string
query_params.pop("sslmode", None)
query_params.pop("channel_binding", None)
clean_query = urlencode(query_params, doseq=True)

# Use pure-Python pg8000 driver (works on Windows even when C-extension DLLs are blocked)
scheme = parsed.scheme
if scheme in ("postgres", "postgresql", "postgresql+psycopg", "postgresql+psycopg2"):
    scheme = "postgresql+pg8000"

normalized_url = urlunparse(parsed._replace(scheme=scheme, query=clean_query))

connect_args = {}
if needs_ssl:
    connect_args["ssl_context"] = ssl.create_default_context()

# Create the SQLAlchemy engine with pool_pre_ping & pool_recycle for Neon idle connections
engine = create_engine(
    normalized_url,
    connect_args=connect_args,
    pool_pre_ping=True,
    pool_recycle=300,
)

# SessionLocal is a factory that creates a new database session per request
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Base class that all our database table models will inherit from
Base = declarative_base()


def get_db():
    """Dependency that gives each API request its own DB session and closes it afterward."""
    db = SessionLocal()
    try:
        yield db
    finally:
        # Always close the connection even if an error happens
        db.close()
