"""Advisora Connect API — built on the quick-stack backbone (FastAPI + SQLModel + JWT).

Fixes vs the experimental quick-stack skeleton:
- Passwords are hashed (PBKDF2-HMAC-SHA256, stdlib) — never plain text, no demo password.
- Proper package-free layout (`main.py` at api root) so `uvicorn main:app` works.
- Advisora models: User, Professional, Enquiry, ProBonoApplication.
- Professionals directory served from the database, seeded on first start.
- DATABASE_URL env: sqlite for local dev, Postgres on Coolify (see docker-compose.yml).
"""

import hashlib
import hmac
import os
import secrets
import smtplib
import uuid
from email.message import EmailMessage
from datetime import datetime, timedelta, timezone
from typing import Optional

import jwt
from fastapi import Depends, FastAPI, HTTPException, Query, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from pydantic import BaseModel, EmailStr
from sqlmodel import Field, Session, SQLModel, create_engine, select

# ---------------------------------------------------------------------------
# Config
# ---------------------------------------------------------------------------
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./advisoraconnect.db")
SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES", "10080"))  # 7 days

engine_args = {"connect_args": {"check_same_thread": False}} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, echo=False, **engine_args)

# ---------------------------------------------------------------------------
# Models
# ---------------------------------------------------------------------------
class User(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str
    email: str = Field(index=True, unique=True)
    password_hash: str
    role: str = Field(default="client")  # client | lawyer | admin
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class Professional(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True)
    location: str = ""
    state: str = ""
    specs: str = ""  # comma-separated
    rating: float = 0.0
    reviews: int = 0
    price: str = ""
    premium: bool = False
    available: bool = False
    firm: str = ""  # solo | firm | ""
    featured: bool = False
    verified: bool = True

    def to_dict(self):
        d = self.model_dump()
        d["specs"] = [s.strip() for s in self.specs.split(",") if s.strip()]
        return d


class Enquiry(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    professional_id: Optional[int] = Field(default=None, foreign_key="professional.id")
    name: str
    email: str
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class ProBonoApplication(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    email: str
    phone: str
    state: str = ""
    city: str = ""
    category: str = ""
    help_needed: str = ""
    urgency: str = ""
    description: str = ""
    employment: str = ""
    monthly_income: str = ""
    dependants: str = ""
    status: str = Field(default="submitted")
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class MagicLinkToken(SQLModel, table=True):
    """Single-use, short-lived magic sign-in tokens (magic links)."""
    id: Optional[int] = Field(default=None, primary_key=True)
    jti: str = Field(index=True, unique=True)
    user_id: int = Field(foreign_key="user.id", index=True)
    expires_at: datetime
    used_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------------------------------------------------------------------------
# Password hashing (PBKDF2-HMAC-SHA256 — no extra dependency)
# ---------------------------------------------------------------------------
def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode(), salt, 200_000)
    return f"pbkdf2$200000${salt.hex()}${digest.hex()}"


def verify_password(password: str, stored: str) -> bool:
    try:
        _, iters, salt_hex, digest_hex = stored.split("$")
        digest = hashlib.pbkdf2_hmac("sha256", password.encode(), bytes.fromhex(salt_hex), int(iters))
        return hmac.compare_digest(digest.hex(), digest_hex)
    except (ValueError, TypeError):
        return False


# ---------------------------------------------------------------------------
# Seed data — professionals currently listed on advisoraconnect.com
# ---------------------------------------------------------------------------
SEED_PROFESSIONALS = [
    dict(name="Fejiro Enemodia", location="Abuja, FCT", state="FCT", specs="Family", rating=5.0, reviews=1, price="₦15,000/hr", available=True, firm="firm", featured=True),
    dict(name="Chinedu Eze", location="Abuja, FCT", state="FCT", specs="Property Law", rating=0.0, reviews=0, available=True, firm="solo", featured=True),
    dict(name="Fatima Adeleke", location="Ikeja, Lagos", state="Lagos", specs="Family Law", available=True, firm="firm", featured=True),
    dict(name="Adebayo Okafor", location="Lagos, Lagos", state="Lagos", specs="Corporate & Commercial Law", firm="firm"),
    dict(name="Rosemary Ikang", location="Lagos, Lagos", state="Lagos", specs="Energy,Corporate,Commercial", available=True, firm="firm"),
    dict(name="Moses Enema", location="Dopemu/Ikeja, Lagos", state="Lagos", specs="Property Law,Family Law", price="₦50,000/hr", available=True, firm="solo"),
    dict(name="Kwame Ugoji", location="Lagos, Lagos", state="Lagos", specs="Corporate & Commercial Advisory,Mergers & Acquisitions,Energy", price="₦100,000/hr", available=True, firm="firm"),
    dict(name="Omoshalewa Awomodu", location="Surulere, Lagos", state="Lagos", specs="Corporate Law,Real Estate Law,Governance", firm="firm"),
    dict(name="Omobola Adekola", location="Lagos, Lagos", state="Lagos", specs="International Trade,Corporate,Mergers & Acquisitions", available=True, firm="firm"),
    dict(name="Isioma Okonkwo", location="Lekki, Lagos", state="Lagos", specs="Corporate Commercial,Property,Oil and Gas", price="₦15,000/hr", available=True, firm="solo"),
    dict(name="Adejumoke Ajala", location="Lagos, Lagos", state="Lagos", specs="Telecommunications Law,Corporate Law,Company Secretary", price="₦15,000/hr", available=True, firm="firm"),
    dict(name="Olaolu Bamigboye"),
    dict(name="Deji Adebambo"),
    dict(name="Abiola Oladele"),
    dict(name="Olaide Awoyera"),
    dict(name="George Ifeonyemetalu"),
    dict(name="Olaoluwa Ajala"),
    dict(name="Jared Mballo"),
]


def seed_professionals(session: Session) -> None:
    count = session.exec(select(Professional)).first()
    if count:
        return
    for p in SEED_PROFESSIONALS:
        session.add(Professional(**p))
    session.commit()


# ---------------------------------------------------------------------------
# App
# ---------------------------------------------------------------------------
app = FastAPI(title="Advisora Connect API", version="0.1.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)
    with Session(engine) as session:
        seed_professionals(session)


def get_session():
    with Session(engine) as session:
        yield session


@app.get("/health")
def health():
    return {"status": "ok"}


# ---------------------------------------------------------------------------
# Auth
# ---------------------------------------------------------------------------
bearer = HTTPBearer(auto_error=False)


def create_access_token(user: User) -> str:
    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    payload = {"sub": str(user.id), "email": user.email, "role": user.role, "exp": expire}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def get_current_user(
    creds: Optional[HTTPAuthorizationCredentials] = Depends(bearer),
    session: Session = Depends(get_session),
) -> User:
    if not creds:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Not authenticated")
    try:
        payload = jwt.decode(creds.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        user_id = int(payload.get("sub"))
    except (jwt.PyJWTError, TypeError, ValueError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    user = session.get(User, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User not found")
    return user


class RegisterIn(BaseModel):
    name: str
    email: EmailStr
    password: str
    role: str = "client"


class LoginIn(BaseModel):
    email: EmailStr
    password: str


@app.post("/api/auth/register", status_code=201)
def register(data: RegisterIn, session: Session = Depends(get_session)):
    existing = session.exec(select(User).where(User.email == data.email.lower())).first()
    if existing:
        raise HTTPException(status_code=400, detail="An account with this email already exists")
    if len(data.password) < 8:
        raise HTTPException(status_code=400, detail="Password must be at least 8 characters")
    role = data.role if data.role in ("client", "lawyer") else "client"
    user = User(name=data.name.strip(), email=data.email.lower(), password_hash=hash_password(data.password), role=role)
    session.add(user)
    session.commit()
    session.refresh(user)
    return {"access_token": create_access_token(user), "token_type": "bearer",
            "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}}


@app.post("/api/auth/login")
def login(data: LoginIn, session: Session = Depends(get_session)):
    user = session.exec(select(User).where(User.email == data.email.lower())).first()
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")
    return {"access_token": create_access_token(user), "token_type": "bearer",
            "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}}


@app.get("/api/auth/me")
def me(user: User = Depends(get_current_user)):
    return {"id": user.id, "name": user.name, "email": user.email, "role": user.role}


# ---------------------------------------------------------------------------
# Magic-link sign-in (registered users)
# - POST /api/auth/magic-link/request {email} -> always generic 200 (no user enumeration)
# - Link expires in 15 minutes and works once (jti tracked in DB)
# - Email sent via SMTP_* env vars; without SMTP the link is logged (dev only).
# - Outside production the link is also returned in the response for local testing.
#   Set ENVIRONMENT=production on Coolify to disable that.
# ---------------------------------------------------------------------------
MAGIC_LINK_MINUTES = 15


class MagicRequestIn(BaseModel):
    email: EmailStr


class MagicVerifyIn(BaseModel):
    token: str


def send_magic_link_email(to_email: str, link: str) -> None:
    host = os.getenv("SMTP_HOST")
    if not host:
        print(f"[magic-link] sign-in link for {to_email}: {link}")
        return
    port = int(os.getenv("SMTP_PORT", "587"))
    sender = os.getenv("SMTP_FROM", "no-reply@advisoraconnect.com")
    msg = EmailMessage()
    msg["Subject"] = "Your Advisora Connect sign-in link"
    msg["From"] = sender
    msg["To"] = to_email
    msg.set_content(
        "Hi,\n\n"
        "Use the link below to sign in to Advisora Connect. "
        f"It expires in {MAGIC_LINK_MINUTES} minutes and can be used once.\n\n"
        f"{link}\n\n"
        "If you didn't request this, you can ignore this email.\n"
    )
    with smtplib.SMTP(host, port, timeout=15) as smtp:
        if os.getenv("SMTP_STARTTLS", "1") == "1":
            smtp.starttls()
        user = os.getenv("SMTP_USER")
        if user:
            smtp.login(user, os.getenv("SMTP_PASSWORD", ""))
        smtp.send_message(msg)


@app.post("/api/auth/magic-link/request")
def request_magic_link(data: MagicRequestIn, session: Session = Depends(get_session)):
    generic = {"message": "If an account exists for that email, a sign-in link is on its way."}
    user = session.exec(select(User).where(User.email == data.email.lower())).first()
    if not user:
        return generic
    jti = uuid.uuid4().hex
    expires_at = datetime.now(timezone.utc) + timedelta(minutes=MAGIC_LINK_MINUTES)
    session.add(MagicLinkToken(jti=jti, user_id=user.id, expires_at=expires_at))
    session.commit()
    payload = {"sub": str(user.id), "purpose": "magic", "jti": jti, "exp": expires_at}
    token = jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)
    frontend = os.getenv("FRONTEND_URL", "http://localhost:3000").rstrip("/")
    link = f"{frontend}/auth/magic?token={token}"
    try:
        send_magic_link_email(user.email, link)
    except Exception as exc:  # never leak SMTP errors to the caller
        print(f"[magic-link] email failed for {user.email}: {exc}")
    if os.getenv("ENVIRONMENT", "development") != "production":
        return {**generic, "magic_link": link}
    return generic


@app.post("/api/auth/magic-link/verify")
def verify_magic_link(data: MagicVerifyIn, session: Session = Depends(get_session)):
    invalid = HTTPException(status_code=401, detail="This sign-in link is invalid, expired, or already used.")
    try:
        payload = jwt.decode(data.token, SECRET_KEY, algorithms=[ALGORITHM])
    except jwt.PyJWTError:
        raise invalid
    if payload.get("purpose") != "magic":
        raise invalid
    record = session.exec(select(MagicLinkToken).where(MagicLinkToken.jti == payload.get("jti"))).first()
    if not record or record.used_at is not None:
        raise invalid
    expires = record.expires_at
    if expires.tzinfo is None:
        expires = expires.replace(tzinfo=timezone.utc)
    if expires < datetime.now(timezone.utc):
        raise invalid
    record.used_at = datetime.now(timezone.utc)
    session.add(record)
    session.commit()
    user = session.get(User, record.user_id)
    if not user:
        raise invalid
    return {"access_token": create_access_token(user), "token_type": "bearer",
            "user": {"id": user.id, "name": user.name, "email": user.email, "role": user.role}}


# ---------------------------------------------------------------------------
# Professionals
# ---------------------------------------------------------------------------
@app.get("/api/professionals")
def list_professionals(
    q: Optional[str] = Query(default=None),
    state: Optional[str] = Query(default=None),
    spec: Optional[str] = Query(default=None),
    featured: bool = Query(default=False),
    session: Session = Depends(get_session),
):
    rows = session.exec(select(Professional)).all()
    if featured:
        rows = [r for r in rows if r.featured] or rows[:3]
    if state:
        rows = [r for r in rows if r.state.lower() == state.lower()]
    if spec:
        s = spec.lower()
        rows = [r for r in rows if s in r.specs.lower()]
    if q:
        needle = q.lower()
        rows = [r for r in rows if needle in (r.name + " " + r.location + " " + r.specs).lower()]
    rows.sort(key=lambda r: (-r.rating, r.name.lower()))
    return [r.to_dict() for r in rows]


@app.get("/api/professionals/{professional_id}")
def get_professional(professional_id: int, session: Session = Depends(get_session)):
    row = session.get(Professional, professional_id)
    if not row:
        raise HTTPException(status_code=404, detail="Professional not found")
    return row.to_dict()


# ---------------------------------------------------------------------------
# Enquiries + pro bono applications
# ---------------------------------------------------------------------------
class EnquiryIn(BaseModel):
    name: str
    email: EmailStr
    message: str
    professional_id: Optional[int] = None


@app.post("/api/enquiries", status_code=201)
def create_enquiry(data: EnquiryIn, session: Session = Depends(get_session)):
    enquiry = Enquiry(**data.model_dump())
    session.add(enquiry)
    session.commit()
    session.refresh(enquiry)
    return {"id": enquiry.id, "status": "received"}


class ProBonoIn(BaseModel):
    first_name: str
    last_name: str
    email: EmailStr
    phone: str
    state: str = ""
    city: str = ""
    category: str = ""
    help_needed: str = ""
    urgency: str = ""
    description: str = ""
    employment: str = ""
    monthly_income: str = ""
    dependants: str = ""


@app.post("/api/pro-bono-applications", status_code=201)
def create_application(data: ProBonoIn, session: Session = Depends(get_session)):
    application = ProBonoApplication(**data.model_dump())
    session.add(application)
    session.commit()
    session.refresh(application)
    return {"id": application.id, "status": application.status}


@app.get("/api/admin/pro-bono-applications")
def list_applications(
    user: User = Depends(get_current_user),
    session: Session = Depends(get_session),
):
    if user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    rows = session.exec(select(ProBonoApplication).order_by(ProBonoApplication.created_at.desc())).all()
    return [r.model_dump(mode="json") for r in rows]
