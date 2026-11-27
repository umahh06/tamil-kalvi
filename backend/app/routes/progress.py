from fastapi import APIRouter, HTTPException
from typing import List, Dict, Any
from app.core.database import db_manager
from app.models.progress import LevelCompleteRequest, LevelCompleteResponse
from app.services.gamification_service import GamificationService

router = APIRouter(prefix="/progress", tags=["Progress"])

@router.get("/{user_id}")
async def get_user_progress(user_id: str):
    progress_col = db_manager.get_collection("progress")
    cursor = await progress_col.find({"user_id": user_id})
    docs = await cursor.to_list(200)
    
    # Return indexed by section and game
    grouped = {}
    for d in docs:
        d.pop("_id", None)
        sec = d.get("section_id")
        game = d.get("game_id")
        if sec not in grouped:
            grouped[sec] = {}
        if game not in grouped[sec]:
            grouped[sec][game] = []
        grouped[sec][game].append(d)

    return {"user_id": user_id, "progress": grouped, "records": docs}

@router.post("/complete-level", response_model=LevelCompleteResponse)
async def complete_level(payload: LevelCompleteRequest):
    result = await GamificationService.process_level_completion(
        user_id=payload.user_id,
        section_id=payload.section_id,
        game_id=payload.game_id,
        level=payload.level,
        score=payload.score,
        max_score=payload.max_score,
        hints_used=payload.hints_used
    )
    return LevelCompleteResponse(**result)
