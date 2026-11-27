import os
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()

class Settings(BaseModel):
    APP_NAME: str = "Tamil AI (தமிழ் AI)"
    APP_VERSION: str = "1.0.0"
    API_PREFIX: str = "/api"
    
    # Database
    MONGODB_URI: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    DATABASE_NAME: str = os.getenv("DATABASE_NAME", "tamil_ai_db")
    
    # STT Provider fallback: "mock", "whisper", "google", "azure"
    STT_PROVIDER: str = os.getenv("STT_PROVIDER", "mock")
    GOOGLE_CLOUD_SPEECH_KEY: str = os.getenv("GOOGLE_CLOUD_SPEECH_KEY", "")
    AZURE_SPEECH_KEY: str = os.getenv("AZURE_SPEECH_KEY", "")
    AZURE_SPEECH_REGION: str = os.getenv("AZURE_SPEECH_REGION", "")
    
    # Security
    SECRET_KEY: str = os.getenv("SECRET_KEY", "tamil_kalvi_secret_educational_token_2026")
    DEFAULT_PARENT_PIN: str = os.getenv("DEFAULT_PARENT_PIN", "1234")
    
    # Rate Limiting & Safety
    MAX_AUDIO_SIZE_BYTES: int = 5 * 1024 * 1024  # 5 MB max audio
    ALLOWED_AUDIO_TYPES: list[str] = ["audio/webm", "audio/wav", "audio/ogg", "audio/mp4", "audio/mpeg"]

settings = Settings()
