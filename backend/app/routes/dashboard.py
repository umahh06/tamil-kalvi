from fastapi import APIRouter
from app.core.database import db_manager
from app.services.gamification_service import GamificationService
from app.services.letter_service import ALL_TAMIL_LETTERS

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])

@router.get("/{user_id}")
async def get_dashboard_summary(user_id: str):
    users_col = db_manager.get_collection("users")
    user_doc = await users_col.find_one({"$or": [{"id": user_id}, {"_id": user_id}]})
    
    user_name = user_doc.get("name", "இளவேந்தன் (Ilaventhan)") if user_doc else "இளவேந்தன் (Ilaventhan)"
    user_avatar = user_doc.get("avatar", "tiger") if user_doc else "tiger"

    rewards = await GamificationService.get_or_create_rewards(user_id)
    progress_col = db_manager.get_collection("progress")
    letter_col = db_manager.get_collection("letter_progress")

    completed_levels = await (await progress_col.find({"user_id": user_id, "status": "completed"})).to_list(300)
    completed_letters = await (await letter_col.find({"user_id": user_id, "status": "completed"})).to_list(300)

    marutham_done = len([l for l in completed_levels if l.get("section_id") == "marutham"])
    neithal_done = len([l for l in completed_levels if l.get("section_id") == "neithal"])
    paalai_done = len([l for l in completed_levels if l.get("section_id") == "paalai"])
    letters_done = len(completed_letters)

    # 4 Section summaries
    sections = [
        {
            "id": "marutham",
            "name": "Marutham",
            "name_ta": "மருதம்",
            "landscape": "Agri & Fields",
            "landscape_ta": "வயலும் வயல் சார்ந்த இடமும்",
            "description": "Explore village life, green paddy crops, animals, farming puzzles and nature.",
            "completed_levels": marutham_done,
            "total_levels": 30,
            "percentage": min(100, round((marutham_done / 30) * 100)),
            "theme_color": "#15803D",
            "bg_color": "bg-emerald-50 dark:bg-emerald-950/30",
            "icon": "🌾",
            "route": "/section/marutham"
        },
        {
            "id": "neithal",
            "name": "Neithal",
            "name_ta": "நெய்தல்",
            "landscape": "Sea & Shore",
            "landscape_ta": "கடலும் கடல் சார்ந்த இடமும்",
            "description": "Discover sea animals, marine biodiversity, traditional catamarans and coral wonders.",
            "completed_levels": neithal_done,
            "total_levels": 30,
            "percentage": min(100, round((neithal_done / 30) * 100)),
            "theme_color": "#0369A1",
            "bg_color": "bg-sky-50 dark:bg-sky-950/30",
            "icon": "🌊",
            "route": "/section/neithal"
        },
        {
            "id": "paalai",
            "name": "Paalai",
            "name_ta": "பாலை",
            "landscape": "Desert & Dunes",
            "landscape_ta": "மணலும் மணல் சார்ந்த இடமும்",
            "description": "Venture into golden sand dunes, desert wildlife, cacti and word exploration puzzles.",
            "completed_levels": paalai_done,
            "total_levels": 30,
            "percentage": min(100, round((paalai_done / 30) * 100)),
            "theme_color": "#B45309",
            "bg_color": "bg-amber-50 dark:bg-amber-950/30",
            "icon": "🏜️",
            "route": "/section/paalai"
        },
        {
            "id": "tamil_letters",
            "name": "Tamil Letters",
            "name_ta": "தமிழ் எழுத்துக்கள்",
            "landscape": "Voice & Script",
            "landscape_ta": "உயிர், மெய், உயிர்மெய் & ஆயுதம்",
            "description": "Master 247 Tamil letters with real-time AI voice recognition, pronunciation and feedback.",
            "completed_levels": letters_done,
            "total_levels": 247,
            "percentage": min(100, round((letters_done / 247) * 100)),
            "theme_color": "#6D28D9",
            "bg_color": "bg-purple-50 dark:bg-purple-950/30",
            "icon": "🗣️",
            "route": "/letters"
        }
    ]

    total_tasks = 90 + 247
    total_completed = len(completed_levels) + letters_done
    overall_progress_pct = min(100, round((total_completed / total_tasks) * 100))

    # Recent achievements
    recent_badges = sorted(
        rewards.get("badges", []),
        key=lambda b: b.get("unlocked_at", ""),
        reverse=True
    )[:4]

    # Smart resume shortcut
    last_unlocked_letter = next(
        (l for l in ALL_TAMIL_LETTERS if l["id"] not in {c["letter_id"] for c in completed_letters}),
        ALL_TAMIL_LETTERS[0]
    )

    resume_shortcut = {
        "title": "Continue Tamil Letters Practice",
        "title_ta": "தமிழ் எழுத்துப் பயிற்சி தொடர்க",
        "subtitle": f"Next Letter: {last_unlocked_letter['letter']} ({last_unlocked_letter['transliteration']})",
        "route": f"/letters?letter={last_unlocked_letter['id']}"
    }

    return {
        "user": {
            "id": user_id,
            "name": user_name,
            "avatar": user_avatar
        },
        "stats": {
            "total_stars": rewards.get("total_stars", 0),
            "total_tokens": rewards.get("total_tokens", 50),
            "completed_levels": len(completed_levels),
            "completed_letters": letters_done,
            "overall_progress_percentage": overall_progress_pct
        },
        "sections": sections,
        "recent_achievements": recent_badges,
        "resume_shortcut": resume_shortcut
    }
