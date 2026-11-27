from pydantic import BaseModel, Field
from typing import Optional, Literal, List
from datetime import datetime

class LetterRecord(BaseModel):
    id: str  # e.g., "uyir_1", "mei_3", "uyir_mei_45", "aayutham_1"
    letter: str  # e.g., "அ", "க்", "க", "ஃ"
    category: Literal["uyir", "mei", "uyir_mei", "aayutham"]
    category_ta: str  # e.g., "உயிரெழுத்துக்கள்"
    transliteration: str  # e.g., "a", "k", "ka"
    example_word: str  # e.g., "அம்மா (Amma - Mother)"
    example_word_ta: str  # e.g., "அம்மா"
    phonetic_variants: List[str] = []
    order: int

class LetterProgressRecord(BaseModel):
    user_id: str
    letter_id: str
    letter: str
    category: str
    status: Literal["locked", "unlocked", "completed"] = "locked"
    accuracy_score: float = 0.0
    attempts: int = 0
    audio_verified: bool = False
    completed_at: Optional[datetime] = None

class LetterVerifyRequest(BaseModel):
    user_id: str
    letter_id: str
    spoken_text: Optional[str] = None
    alternatives: List[str] = []
    confidence: Optional[float] = 1.0

class LetterVerifyResponse(BaseModel):
    is_correct: bool
    accuracy_score: float
    matched_term: Optional[str] = None
    feedback_en: str
    feedback_ta: str
    unlocked_next_letter_id: Optional[str] = None
    stars_earned: int = 0
    tokens_earned: int = 0
    new_badge: Optional[dict] = None
