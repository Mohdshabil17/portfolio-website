# Shabil Sheikh — Full-Stack Developer Portfolio

A clean, responsive full-stack portfolio built with **React (Vite)**, **Python FastAPI**, **SQLAlchemy**, **Pydantic**, and **PostgreSQL**.

## Folder Structure

```text
portfolio/
├── backend/
│   ├── app/
│   │   ├── routes/
│   │   │   ├── projects.py   # GET /projects
│   │   │   └── contact.py    # POST /contact
│   │   ├── database.py       # SQLAlchemy engine, SessionLocal, get_db()
│   │   ├── main.py           # FastAPI app, CORS, GET /health
│   │   ├── models.py         # PostgreSQL tables (projects, messages)
│   │   └── schemas.py        # Pydantic validation & response schemas
│   ├── .env.example
│   ├── requirements.txt
│   └── seed.py               # Seeds 3 portfolio projects
├── frontend/
│   ├── src/
│   │   ├── api/client.js     # Fetch helpers using VITE_API_URL
│   │   ├── assets/           # Portrait image
│   │   ├── components/       # Navbar, Hero, ProjectCard, ServiceCard, Timeline, ContactForm, Footer, CursorGlow
│   │   ├── pages/            # Home, Projects, About, Contact
│   │   ├── App.jsx           # React Router setup
│   │   └── index.css         # CSS variables, glass cards, responsive layout
│   ├── .env.example
│   └── package.json
├── .gitignore
└── README.md
```

---

## Local Setup & Running

### 1. Backend (FastAPI + PostgreSQL)

```powershell
cd portfolio/backend
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

Create `portfolio/backend/.env` (copy from `.env.example`):

```env
DATABASE_URL=postgresql://USER:PASSWORD@HOST:PORT/DB_NAME?sslmode=require
ALLOWED_ORIGINS=http://localhost:5173
```

Seed the database and start the API server:

```powershell
python seed.py --reset
uvicorn app.main:app --reload --port 8000
```

- Health check: `http://localhost:8000/health`
- Interactive API docs: `http://localhost:8000/docs`

### 2. Frontend (React + Vite)

```powershell
cd portfolio/frontend
npm install
```

Create `portfolio/frontend/.env` (copy from `.env.example`):

```env
VITE_API_URL=http://localhost:8000
```

Start the dev server:

```powershell
npm run dev
```

Open `http://localhost:5173`.

---

## How It Works (Quick Interview Summary)

1. **Database Layer (`database.py` + `models.py`):**
   `database.py` reads `DATABASE_URL` from `.env`, creates a SQLAlchemy `engine` (connection pool), and provides a `get_db()` dependency that opens a fresh database session per request and closes it in a `finally` block. `models.py` defines two tables: `projects` and `messages`.
2. **Validation Layer (`schemas.py`):**
   Pydantic validates incoming JSON before it touches the database. `ContactCreate` uses `EmailStr` to reject invalid emails and a `@field_validator` to reject empty or whitespace-only names/messages.
3. **API Layer (`main.py` + `routes/`):**
   FastAPI exposes `GET /health`, `GET /projects`, and `POST /contact`. `CORSMiddleware` reads `ALLOWED_ORIGINS` so only trusted frontend URLs can call the API from a browser.
4. **Frontend Layer (`client.js` + React pages):**
   `Home` and `Projects` fetch live project data via `GET /projects` inside `useEffect`. `ContactForm` submits JSON to `POST /contact` and shows loading, success, or validation error feedback.

---

## Free-Tier Deployment Guide (Neon + Render + Vercel)

### 1. Database on Neon (Free Tier)
1. Create a project on [neon.tech](https://neon.tech).
2. Copy the **Connection String** (`postgresql://...sslmode=require`).
3. Run `seed.py` once locally with that `DATABASE_URL` in `portfolio/backend/.env` so the `projects` table is populated.

### 2. Backend on Render (Free Tier)
1. Push your `portfolio/` repo to GitHub (make sure `.env` is ignored).
2. On [render.com](https://render.com), create a **New Web Service** connected to your repo.
3. Set **Root Directory** to `portfolio/backend`.
4. **Build Command:** `pip install -r requirements.txt`
5. **Start Command:** `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
6. Add **Environment Variables** in Render:
   - `DATABASE_URL` = your Neon connection string
   - `ALLOWED_ORIGINS` = `https://your-vercel-app.vercel.app` (update after deploying Vercel)

### 3. Frontend on Vercel (Free Tier)
1. On [vercel.com](https://vercel.com), **Add New Project** and import your GitHub repo.
2. Set **Root Directory** to `portfolio/frontend`.
3. **Framework Preset:** `Vite` (Build Command: `npm run build`, Output Directory: `dist`).
4. Add **Environment Variable** in Vercel:
   - `VITE_API_URL` = `https://your-render-service.onrender.com`
5. Deploy, copy your Vercel URL, and add it to `ALLOWED_ORIGINS` on Render.

---

## 10 Likely Interview Questions & Short Answers

1. **Why did you use both SQLAlchemy models (`models.py`) and Pydantic schemas (`schemas.py`)?**
   SQLAlchemy models define how data is stored in PostgreSQL tables, while Pydantic schemas validate incoming API requests and control what fields are returned in JSON responses.

2. **What does `get_db()` with `yield` do in FastAPI?**
   It is a FastAPI dependency that creates a new SQLAlchemy session for each request, yields it to the route handler, and guarantees `db.close()` runs in the `finally` block so database connections don't leak.

3. **How do you prevent invalid contact form data from reaching PostgreSQL?**
   On the backend, Pydantic's `ContactCreate` uses `EmailStr` and a custom `@field_validator` that strips whitespace and rejects blank strings, automatically returning a `422 Unprocessable Entity` error. On the frontend, `ContactForm.jsx` also checks for empty fields before sending the request.

4. **Why did you need CORS, and how did you configure it?**
   Browsers block requests between different origins (e.g., React on `localhost:5173` calling FastAPI on `localhost:8000`). I enabled `CORSMiddleware` in `main.py` and loaded allowed origins from `ALLOWED_ORIGINS` in `.env` instead of hardcoding `"*"`.

5. **How does `database.py` handle standard `postgresql://` URLs when using `psycopg` v3?**
   SQLAlchemy defaults `postgresql://` to `psycopg2`. Since `requirements.txt` uses `psycopg[binary]` (v3), `database.py` normalizes `postgresql://` (or `postgres://`) to `postgresql+psycopg://` automatically.

6. **How does the Projects page avoid hardcoded data?**
   In `Home.jsx` and `Projects.jsx`, a `useEffect` hook calls `fetchProjects()` from `src/api/client.js`, which sends `GET /projects` to FastAPI. FastAPI queries PostgreSQL and returns the rows as JSON, which React stores in `useState`.

7. **Why do you use `db.refresh(new_message)` after `db.commit()` in `POST /contact`?**
   `id` and `created_at` are generated by PostgreSQL when the row is inserted. Calling `db.refresh(new_message)` reloads those generated values onto the Python object so the API can return them in `ContactOut`.

8. **Why is `VITE_API_URL` prefixed with `VITE_`?**
   Vite only exposes environment variables prefixed with `VITE_` to browser-side React code via `import.meta.env`, preventing accidental exposure of server-side secrets.

9. **What happens if `seed.py` is run twice?**
   By default, `seed.py` checks `db.query(Project).count()` and skips inserting if projects already exist, preventing duplicates. Passing `--reset` clears and re-inserts the 3 projects.

10. **How would you scale or improve this app in production?**
    Add Alembic for database migrations instead of `Base.metadata.create_all()`, add rate limiting on `POST /contact` to prevent spam, and add pagination (`limit`/`offset`) on `GET /projects`.
