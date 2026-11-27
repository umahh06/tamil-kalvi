from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime

class UserCreate(BaseModel):
    name: str = Field(..., min_length=1, max_length=50)
    avatar: str = Field(default="tiger")  # e.g., tiger, elephant, peacock, parrot, deer
    age: Optional[int] = Field(default=6, ge=3, le=14)
    parent_pin: Optional[str] = Field(default=None, max_length=4)

class UserUpdate(BaseModel):
    name: Optional[str] = None
    avatar: Optional[str] = None
    age: Optional[int] = None
    parent_pin: Optional[str] = None

class UserResponse(BaseModel):
    id: str
    name: str
    avatar: str
    age: int
    has_pin: bool
    created_at: datetime
    updated_at: datetime
