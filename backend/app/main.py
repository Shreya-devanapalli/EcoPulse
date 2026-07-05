from fastapi.middleware.cors import CORSMiddleware

from fastapi import FastAPI
from app.routes.upload import router as upload_router

app = FastAPI(
    title="EcoPulse API",
    version="1.0.0",
    description="AI-Powered Community Sustainability Intelligence Platform"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {
        "message": "Welcome to EcoPulse API 🌱",
        "status": "Backend is running successfully!"
    }


@app.get("/health")
def health():
    return {
        "status": "Healthy"
    }


app.include_router(upload_router)