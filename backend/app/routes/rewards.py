from fastapi import APIRouter
from app.core.database import db_manager
from app.services.gamification_service import GamificationService, AVAILABLE_BADGES

router = APIRouter(prefix="/rewards", tags=["Rewards"])

@router.get("/{user_id}")
async def get_user_rewards(user_id: str):
    rewards = await GamificationService.get_or_create_rewards(user_id)
    rewards.pop("_id", None)
    
    unlocked_badge_ids = {b.get("id") for b in rewards.get("badges", [])}
    
    # Return all badges with is_unlocked flag and unlock date
    badges_catalog = []
    for b in AVAILABLE_BADGES:
        b_copy = dict(b)
        b_copy["is_unlocked"] = b["id"] in unlocked_badge_ids
        unlocked_entry = next((item for item in rewards.get("badges", []) if item.get("id") == b["id"]), None)
        b_copy["unlocked_at"] = unlocked_entry.get("unlocked_at") if unlocked_entry else None
        badges_catalog.append(b_copy)

    # Calculate section progress stats for charts
    progress_col = db_manager.get_collection("progress")
    user_levels = await (await progress_col.find({"user_id": user_id, "status": "completed"})).to_list(200)

    marutham_completed = len([l for l in user_levels if l.get("section_id") == "marutham"])
    neithal_completed = len([l for l in user_levels if l.get("section_id") == "neithal"])
    paalai_completed = len([l for l in user_levels if l.get("section_id") == "paalai"])
    
    # 30 levels per section (6 games * 5 levels)
    section_breakdown = [
        {"section": "Marutham", "section_ta": "மருதம்", "completed": marutham_completed, "total": 30, "color": "#15803D"},
        {"section": "Neithal", "section_ta": "நெய்தல்", "completed": neithal_completed, "total": 30, "color": "#0369A1"},
        {"section": "Paalai", "section_ta": "பாலை", "completed": paalai_completed, "total": 30, "color": "#B45309"},
    ]

    total_levels = 90
    total_completed = marutham_completed + neithal_completed + paalai_completed
    progress_percentage = min(100, round((total_completed / total_levels) * 100))

    return {
        "user_id": user_id,
        "total_stars": rewards.get("total_stars", 0),
        "total_tokens": rewards.get("total_tokens", 50),
        "completed_levels_count": rewards.get("completed_levels_count", 0),
        "progress_percentage": progress_percentage,
        "badges": badges_catalog,
        "section_breakdown": section_breakdown
    }
