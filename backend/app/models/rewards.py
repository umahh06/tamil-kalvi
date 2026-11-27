from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class Badge(BaseModel):
    id: str
    title: str
    title_ta: str
    description: str
    description_ta: str
    icon: str
    category: str  # game, milestone, letter, special
    unlocked_at: Optional[datetime] = None
    is_unlocked: bool = False

class Achievement(BaseModel):
    id: str
    title: str
    title_ta: str
    description: str
    description_ta: str
    icon: str
    reward_tokens: int = 50
    progress: int = 0
    max_progress: int = 100
    unlocked_at: Optional[datetime] = None
    is_unlocked: bool = False

class UserRewards(BaseModel):
    user_id: str
    total_stars: int = 0
    total_tokens: int = 0
    completed_levels_count: int = 0
    badges: List[Badge] = []
    achievements: List[Achievement] = []
    updated_at: datetime = Field(default_factory=datetime.utcnow)
