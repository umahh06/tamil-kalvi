from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager

from app.core.config import settings
from app.core.database import db_manager
from app.routes.users import router as users_router
from app.routes.progress import router as progress_router
from app.routes.rewards import router as rewards_router
from app.routes.letters import router as letters_router
from app.routes.dashboard import router as dashboard_router
from app.routes.speech import router as speech_router

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: Connect to DB (Mongo or graceful persistent fallback)
    await db_manager.connect()
    yield
    # Shutdown: Disconnect cleanly
    await db_manager.disconnect()

app = FastAPI(
    title=settings.APP_NAME,
    version=settings.APP_VERSION,
    description="Backend API for Tamil AI educational platform.",
    lifespan=lifespan
)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(users_router, prefix=settings.API_PREFIX)
app.include_router(progress_router, prefix=settings.API_PREFIX)
app.include_router(rewards_router, prefix=settings.API_PREFIX)
app.include_router(letters_router, prefix=settings.API_PREFIX)
app.include_router(dashboard_router, prefix=settings.API_PREFIX)
app.include_router(speech_router, prefix=settings.API_PREFIX)

@app.get("/")
async def root():
    return {
        "app": settings.APP_NAME,
        "version": settings.APP_VERSION,
        "status": "running",
        "docs": "/docs",
        "database": "MongoDB" if db_manager.is_mongo_active else "Local Persistent JSON DB"
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "db_connected": True,
        "mode": "mongodb" if db_manager.is_mongo_active else "fallback_local",
        "stt_provider": settings.STT_PROVIDER
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
