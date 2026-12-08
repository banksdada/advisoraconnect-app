# Advisora Connect — Web App

Full-stack rebuild of [advisoraconnect.com](https://www.advisoraconnect.com/) on the **quick-stack** backbone (FastAPI + Next.js + PostgreSQL + Docker/Coolify), fixed up from the experimental skeleton into a working app:

- **API** (`api/`, FastAPI + SQLModel + JWT): Users with hashed passwords (PBKDF2), Professionals directory seeded from the live site (18 named profiles), Enquiries, Pro Bono applications, and **magic-link sign-in** (single-use, 15-minute links emailed via SMTP — logged instead when SMTP isn't configured).
- **Web** (`web/`, Next.js 14 app router): homepage, professionals directory (filters/search over API data), About, Advisora Impact, working pro-bono application form, blog placeholder, register/login (**password or magic link**).
- **Deploy**: `docker-compose.yml` (web → api → Postgres) for Coolify. The browser only talks to the web service; Next.js rewrites proxy `/api/*` to the API, so only one public domain is needed.

The separate `advisoraconnect-clone` repo is the earlier static front-end — kept as design reference/demo. This app is the going-forward codebase intended to replace the Vercel hosting. Hosting stays on the demo URL for now; the live domain/DNS move happens later.

## Run locally

API (SQLite by default):

```bash
cd api
python3 -m venv .venv && source .venv/bin/activate   # or: uv venv .venv
pip install -r requirements.txt                      # or: uv pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

Web (proxies `/api/*` to `API_URL`, default `http://localhost:8000`):

```bash
cd web
npm install
API_URL=http://localhost:8000 npm run dev   # http://localhost:3000
```

Magic links locally: without `SMTP_HOST`, the API logs the sign-in link and (outside production) returns it in the request response, and the login page shows a demo “click to sign in” link. First start seeds the 18 professionals from the live directory.

## Coolify deployment

1. **Resources → New** from this repo, type **Docker Compose** (`docker-compose.yml`).
2. Set environment variables (see `.env.example`):
   - `POSTGRES_PASSWORD` — strong value
   - `SECRET_KEY` — strong random value, at least 32 characters
   - `ENVIRONMENT=production` — magic links are emailed only, never returned by the API
   - `FRONTEND_URL` — your public web URL, e.g. `https://advisoraconnect.com`
   - `SMTP_*` — your mail server, so magic links actually arrive (without it, links are only logged)
3. Assign your domain to the **web** service (port **3000**). The `api` and `db` services stay internal; Postgres data persists in the `pgdata` volume.
4. Deploy. `GET /health` on the API returns `{"status":"ok"}` internally; the seeded professionals appear at `/professionals`.

Notes / next steps: there is no admin UI yet — promote a user to `role='admin'` directly in the database to use `GET /api/admin/pro-bono-applications`. Lawyer onboarding/verification approval, enquiries inbox, consultation booking and payments are the next build phases on this backbone.

## Structure

```
api/main.py            FastAPI app: auth (password + magic link), professionals, enquiries, applications
web/app/               Next.js pages (home, professionals, about, pro-bono, apply, blog, login, register, auth/magic)
web/components/        Header (auth-aware), Footer, ProCard
web/lib/api.ts         Server-side API client + types
docker-compose.yml     db (Postgres) + api + web for Coolify
```
