from fastapi import APIRouter, HTTPException, Query
from typing import Optional
from app.services.letter_service import LetterService, ALL_TAMIL_LETTERS
from app.models.letter import LetterVerifyRequest, LetterVerifyResponse

router = APIRouter(prefix="/letters", tags=["Tamil Letters"])

@router.get("")
async def get_letters(category: Optional[str] = Query(None)):
    letters = LetterService.get_all_letters(category)
    return {"total": len(letters), "letters": letters}

@router.get("/progress/{user_id}")
async def get_user_letters_progress(user_id: str):
    progress = await LetterService.get_user_letters_progress(user_id)
    completed_count = len([p for p in progress if p.get("status") == "completed"])
    return {
        "user_id": user_id,
        "total_letters": len(ALL_TAMIL_LETTERS),
        "completed_count": completed_count,
        "remaining_count": len(ALL_TAMIL_LETTERS) - completed_count,
        "letters": progress
    }

@router.post("/verify", response_model=LetterVerifyResponse)
async def verify_letter_speech(payload: LetterVerifyRequest):
    result = await LetterService.verify_and_unlock(
        user_id=payload.user_id,
        letter_id=payload.letter_id,
        spoken_text=payload.spoken_text,
        alternatives=payload.alternatives
    )
    return LetterVerifyResponse(**result)
