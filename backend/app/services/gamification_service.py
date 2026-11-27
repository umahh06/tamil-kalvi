from typing import Dict, Any, List, Tuple
from datetime import datetime
from app.core.database import db_manager

# All defined badges
AVAILABLE_BADGES = [
    {
        "id": "first_step",
        "title": "First Step",
        "title_ta": "முதல் அடி",
        "description": "Complete your very first game level!",
        "description_ta": "உங்கள் முதல் விளையாட்டை முடித்தீர்கள்!",
        "icon": "🌱",
        "category": "milestone"
    },
    {
        "id": "star_collector_10",
        "title": "Star Collector",
        "title_ta": "நட்சத்திர சேகரிப்பாளர்",
        "description": "Earn 10 stars across any levels",
        "description_ta": "10 நட்சத்திரங்களை வென்றீர்கள்",
        "icon": "⭐",
        "category": "milestone"
    },
    {
        "id": "star_master_50",
        "title": "Star Champion",
        "title_ta": "நட்சத்திர நாயகன்",
        "description": "Earn 50 stars across any levels",
        "description_ta": "50 நட்சத்திரங்களை வென்றீர்கள்",
        "icon": "🌟",
        "category": "milestone"
    },
    {
        "id": "token_100",
        "title": "Century Saver",
        "title_ta": "நாணய சிகரம்",
        "description": "Collect 100 gold learning tokens",
        "description_ta": "100 தங்க நாணயங்களைச் சேகரித்தீர்கள்",
        "icon": "🪙",
        "category": "milestone"
    },
    {
        "id": "perfect_score",
        "title": "Sharp Mind",
        "title_ta": "கூர்மையான அறிவு",
        "description": "Complete a level with 100% accuracy without hints",
        "description_ta": "100% மதிப்பெண்ணுடன் உதவிக்குறிப்பின்றி முடித்தீர்கள்",
        "icon": "🎯",
        "category": "game"
    },
    {
        "id": "marutham_master",
        "title": "Marutham Guardian",
        "title_ta": "மருத நாயகன்",
        "description": "Complete all levels across Marutham games",
        "description_ta": "மருத நில விளையாட்டுகள் அனைத்தையும் முடித்தீர்கள்",
        "icon": "🌾",
        "category": "achievement"
    },
    {
        "id": "neithal_master",
        "title": "Neithal Explorer",
        "title_ta": "நெய்தல் மாலுமி",
        "description": "Complete all levels across Neithal games",
        "description_ta": "நெய்தல் நில விளையாட்டுகள் அனைத்தையும் முடித்தீர்கள்",
        "icon": "🌊",
        "category": "achievement"
    },
    {
        "id": "paalai_master",
        "title": "Paalai Conqueror",
        "title_ta": "பாலை வெற்றியாளர்",
        "description": "Complete all levels across Paalai games",
        "description_ta": "பாலை நில விளையாட்டுகள் அனைத்தையும் முடித்தீர்கள்",
        "icon": "🏜️",
        "category": "achievement"
    },
    {
        "id": "uyir_master",
        "title": "Uyir Scholar",
        "title_ta": "உயிரெழுத்து மேதை",
        "description": "Master all 12 Uyir letters through speech",
        "description_ta": "12 உயிரெழுத்துக்களையும் பேசிப் பழகி முடித்தீர்கள்",
        "icon": "📜",
        "category": "letter"
    },
    {
        "id": "mei_master",
        "title": "Mei Scholar",
        "title_ta": "மெய்யெழுத்து மேதை",
        "description": "Master all 18 Mei letters through speech",
        "description_ta": "18 மெய்யெழுத்துக்களையும் பேசிப் பழகி முடித்தீர்கள்",
        "icon": "🪶",
        "category": "letter"
    },
    {
        "id": "letter_champion",
        "title": "Tamil AI Champion",
        "title_ta": "தமிழ் AI நாயகன்",
        "description": "Complete 50+ Tamil letters through voice practice",
        "description_ta": "50-க்கும் மேற்பட்ட தமிழ் எழுத்துக்களைக் கற்றுத் தேர்ந்தீர்கள்",
        "icon": "👑",
        "category": "letter"
    }
]

class GamificationService:
    @staticmethod
    def calculate_stars_and_tokens(score: int, max_score: int, hints_used: int = 0) -> Tuple[int, int]:
        if max_score <= 0:
            return 0, 0
        ratio = score / max_score
        if ratio >= 0.90:
            stars = 3
        elif ratio >= 0.70:
            stars = 2
        elif ratio >= 0.50:
            stars = 1
        else:
            stars = 0

        if stars == 0:
            tokens = max(5, int(score * 2))
        else:
            tokens = 20 + (stars * 10)
            if ratio >= 0.99 and hints_used == 0:
                tokens += 15  # Perfect score bonus
            tokens = max(10, tokens - (hints_used * 2))
        return stars, tokens

    @staticmethod
    async def get_or_create_rewards(user_id: str) -> Dict[str, Any]:
        rewards_col = db_manager.get_collection("rewards")
        record = await rewards_col.find_one({"user_id": user_id})
        if not record:
            record = {
                "user_id": user_id,
                "total_stars": 0,
                "total_tokens": 50,  # Welcome gift tokens
                "completed_levels_count": 0,
                "badges": [],
                "achievements": [],
                "updated_at": datetime.utcnow().isoformat()
            }
            await rewards_col.insert_one(record)
        return record

    @classmethod
    async def process_level_completion(
        cls,
        user_id: str,
        section_id: str,
        game_id: str,
        level: int,
        score: int,
        max_score: int,
        hints_used: int = 0
    ) -> Dict[str, Any]:
        stars, tokens = cls.calculate_stars_and_tokens(score, max_score, hints_used)
        progress_col = db_manager.get_collection("progress")
        rewards_col = db_manager.get_collection("rewards")
        
        # Fetch current record for this level
        level_filter = {"user_id": user_id, "section_id": section_id, "game_id": game_id, "level": level}
        existing_level = await progress_col.find_one(level_filter)
        
        prev_stars = existing_level.get("stars", 0) if existing_level else 0
        is_first_pass = existing_level is None or existing_level.get("status") != "completed"
        
        # Save level progress
        status = "completed" if stars >= 1 else "unlocked"
        await progress_col.update_one(
            level_filter,
            {
                "$set": {
                    "status": status,
                    "stars": max(prev_stars, stars),
                    "best_score": max(existing_level.get("best_score", 0) if existing_level else 0, score),
                    "updated_at": datetime.utcnow().isoformat()
                },
                "$inc": {"attempts": 1}
            },
            upsert=True
        )

        # Unlock next level if passed with >= 1 star
        next_level = level + 1 if (stars >= 1 and level < 5) else None
        if next_level:
            next_filter = {"user_id": user_id, "section_id": section_id, "game_id": game_id, "level": next_level}
            existing_next = await progress_col.find_one(next_filter)
            if not existing_next or existing_next.get("status") == "locked":
                await progress_col.update_one(
                    next_filter,
                    {"$set": {"status": "unlocked", "stars": 0, "best_score": 0, "attempts": 0, "updated_at": datetime.utcnow().isoformat()}},
                    upsert=True
                )

        # Update rewards (stars difference + tokens)
        rewards = await cls.get_or_create_rewards(user_id)
        stars_diff = max(0, stars - prev_stars)
        
        new_total_stars = rewards.get("total_stars", 0) + stars_diff
        new_total_tokens = rewards.get("total_tokens", 0) + tokens
        new_completed_count = rewards.get("completed_levels_count", 0) + (1 if is_first_pass and stars >= 1 else 0)

        # Evaluate new badges
        existing_badge_ids = {b.get("id") for b in rewards.get("badges", [])}
        newly_unlocked_badges = []

        # Badge: First Step
        if "first_step" not in existing_badge_ids and stars >= 1:
            badge = next((b for b in AVAILABLE_BADGES if b["id"] == "first_step"), None)
            if badge:
                badge_copy = dict(badge)
                badge_copy["unlocked_at"] = datetime.utcnow().isoformat()
                newly_unlocked_badges.append(badge_copy)

        # Badge: 10 Stars
        if "star_collector_10" not in existing_badge_ids and new_total_stars >= 10:
            badge = next((b for b in AVAILABLE_BADGES if b["id"] == "star_collector_10"), None)
            if badge:
                badge_copy = dict(badge)
                badge_copy["unlocked_at"] = datetime.utcnow().isoformat()
                newly_unlocked_badges.append(badge_copy)

        # Badge: 50 Stars
        if "star_master_50" not in existing_badge_ids and new_total_stars >= 50:
            badge = next((b for b in AVAILABLE_BADGES if b["id"] == "star_master_50"), None)
            if badge:
                badge_copy = dict(badge)
                badge_copy["unlocked_at"] = datetime.utcnow().isoformat()
                newly_unlocked_badges.append(badge_copy)

        # Badge: 100 Tokens
        if "token_100" not in existing_badge_ids and new_total_tokens >= 100:
            badge = next((b for b in AVAILABLE_BADGES if b["id"] == "token_100"), None)
            if badge:
                badge_copy = dict(badge)
                badge_copy["unlocked_at"] = datetime.utcnow().isoformat()
                newly_unlocked_badges.append(badge_copy)

        # Badge: Perfect score
        if "perfect_score" not in existing_badge_ids and stars == 3 and hints_used == 0 and score == max_score:
            badge = next((b for b in AVAILABLE_BADGES if b["id"] == "perfect_score"), None)
            if badge:
                badge_copy = dict(badge)
                badge_copy["unlocked_at"] = datetime.utcnow().isoformat()
                newly_unlocked_badges.append(badge_copy)

        # Check section master badges
        section_levels = await (await progress_col.find({"user_id": user_id, "section_id": section_id, "status": "completed"})).to_list(100)
        # 6 games * 5 levels = 30 levels per section
        if len(section_levels) >= 30:
            sec_badge_id = f"{section_id}_master"
            if sec_badge_id not in existing_badge_ids:
                badge = next((b for b in AVAILABLE_BADGES if b["id"] == sec_badge_id), None)
                if badge:
                    badge_copy = dict(badge)
                    badge_copy["unlocked_at"] = datetime.utcnow().isoformat()
                    newly_unlocked_badges.append(badge_copy)

        updated_badges = rewards.get("badges", []) + newly_unlocked_badges
        await rewards_col.update_one(
            {"user_id": user_id},
            {
                "$set": {
                    "total_stars": new_total_stars,
                    "total_tokens": new_total_tokens,
                    "completed_levels_count": new_completed_count,
                    "badges": updated_badges,
                    "updated_at": datetime.utcnow().isoformat()
                }
            }
        )

        feedback_en = "Awesome job! You nailed this level!" if stars >= 2 else ("Good effort! Level completed!" if stars == 1 else "Nice try! Let's practice once more!")
        feedback_ta = "சபாஷ்! அருமையாக முடித்தீர்கள்!" if stars >= 2 else ("நல்ல முயற்சி! அடுத்த நிலைக்கு செல்வோம்!" if stars == 1 else "பரவாயில்லை! மீண்டும் ஒருமுறை முயற்சிப்போம்!")

        return {
            "stars_earned": stars,
            "tokens_earned": tokens,
            "next_level_unlocked": next_level,
            "new_badges": newly_unlocked_badges,
            "total_stars": new_total_stars,
            "total_tokens": new_total_tokens,
            "message": feedback_en,
            "message_ta": feedback_ta
        }
