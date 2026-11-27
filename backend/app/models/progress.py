from pydantic import BaseModel, Field
from typing import Optional, Literal
from datetime import datetime

class LevelProgressRecord(BaseModel):
    user_id: str
    section_id: str  # marutham, neithal, paalai
    game_id: str     # e.g. marutham_crops, neithal_sea_animals
    level: int       # 1 to 5
    status: Literal["locked", "unlocked", "completed"] = "locked"
    stars: int = Field(default=0, ge=0, le=3)
    best_score: int = Field(default=0, ge=0)
    attempts: int = Field(default=0, ge=0)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class LevelCompleteRequest(BaseModel):
    user_id: str
    section_id: str
    game_id: str
    level: int
    score: int
    max_score: int
    hints_used: int = 0
    time_taken_seconds: int = 0

class LevelCompleteResponse(BaseModel):
    stars_earned: int
    tokens_earned: int
    next_level_unlocked: Optional[int]
    new_badges: list[dict] = []
    new_achievements: list[dict] = []
    total_stars: int
    total_tokens: int
    message: str
    message_ta: str
