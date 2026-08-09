import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from app.config import settings
from app.database.init_db import init_database
from app.routes.auth import router as auth_router
from app.routes.contract import router as contract_router
from app.routes.ai import router as ai_router
from app.routes.dashboard import router as dashboard_router

app = FastAPI(
    title="LexiScan AI API",
    description="Intelligent Contract Analysis & Risk Assessment Platform",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://localhost:3000",
        "http://127.0.0.1:5173",
        os.getenv("FRONTEND_URL", "")
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
# Ensure uploads directory exists
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)

# Include all routers
app.include_router(auth_router)
app.include_router(contract_router)
app.include_router(ai_router)
app.include_router(dashboard_router)

@app.on_event("startup")
def on_startup():
    init_database()

@app.get("/")
def home():
    return {
        "message": "Welcome to LexiScan AI API",
        "status": "Running Successfully",
        "version": "1.0.0"
    }

@app.get("/health")
def health():
    return {"status": "Healthy"}