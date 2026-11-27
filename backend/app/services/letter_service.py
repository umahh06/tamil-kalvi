import unicodedata
import re
from typing import List, Dict, Any, Optional
from datetime import datetime
from app.core.database import db_manager

# 12 Uyir Letters
UYIR_LETTERS = [
    {"letter": "அ", "transliteration": "a", "example_word": "அம்மா", "example_meaning": "Mother", "phonetics": ["a", "ah", "amma", "ammu", "அ"]},
    {"letter": "ஆ", "transliteration": "aa", "example_word": "ஆடு", "example_meaning": "Goat", "phonetics": ["aa", "aadu", "adu", "ஆ"]},
    {"letter": "இ", "transliteration": "i", "example_word": "இலை", "example_meaning": "Leaf", "phonetics": ["i", "ilai", "e", "இ"]},
    {"letter": "ஈ", "transliteration": "ee", "example_word": "ஈட்டி", "example_meaning": "Spear", "phonetics": ["ee", "eetti", "etti", "ஈ"]},
    {"letter": "உ", "transliteration": "u", "example_word": "உரல்", "example_meaning": "Mortar", "phonetics": ["u", "ural", "oo", "உ"]},
    {"letter": "ஊ", "transliteration": "oo", "example_word": "ஊஞ்சல்", "example_meaning": "Swing", "phonetics": ["oo", "oonjal", "unjal", "ஊ"]},
    {"letter": "எ", "transliteration": "e", "example_word": "எலி", "example_meaning": "Rat", "phonetics": ["e", "eli", "ye", "எ"]},
    {"letter": "ஏ", "transliteration": "ae", "example_word": "ஏணி", "example_meaning": "Ladder", "phonetics": ["ae", "eani", "aeni", "ஏ"]},
    {"letter": "ஐ", "transliteration": "ai", "example_word": "ஐந்து", "example_meaning": "Five", "phonetics": ["ai", "ainthu", "aintu", "eye", "ஐ"]},
    {"letter": "ஒ", "transliteration": "o", "example_word": "ஒட்டகம்", "example_meaning": "Camel", "phonetics": ["o", "ottagam", "oh", "ஒ"]},
    {"letter": "ஓ", "transliteration": "oa", "example_word": "ஓடம்", "example_meaning": "Boat", "phonetics": ["oa", "oodam", "odam", "ஓ"]},
    {"letter": "ஔ", "transliteration": "au", "example_word": "ஔவையார்", "example_meaning": "Avvaiyar", "phonetics": ["au", "avvaiyar", "ow", "ஔ"]},
]

# 18 Mei Letters
MEI_LETTERS = [
    {"letter": "க்", "transliteration": "ik", "example_word": "கொக்கு", "example_meaning": "Crane", "phonetics": ["ik", "k", "ikku", "kokku", "க்"]},
    {"letter": "ங்", "transliteration": "ing", "example_word": "சிங்கம்", "example_meaning": "Lion", "phonetics": ["ing", "ng", "singam", "ங்"]},
    {"letter": "ச்", "transliteration": "ich", "example_word": "எலுமிச்சை", "example_meaning": "Lemon", "phonetics": ["ich", "ch", "elumichai", "ச்"]},
    {"letter": "ஞ்", "transliteration": "inj", "example_word": "பஞ்சு", "example_meaning": "Cotton", "phonetics": ["inj", "nj", "panju", "ஞ்"]},
    {"letter": "ட்", "transliteration": "it", "example_word": "பட்டம்", "example_meaning": "Kite", "phonetics": ["it", "t", "pattam", "ட்"]},
    {"letter": "ண்", "transliteration": "inn", "example_word": "கண்", "example_meaning": "Eye", "phonetics": ["inn", "nn", "kann", "kan", "ண்"]},
    {"letter": "த்", "transliteration": "ith", "example_word": "நத்தை", "example_meaning": "Snail", "phonetics": ["ith", "th", "nathai", "த்"]},
    {"letter": "ந்", "transliteration": "indh", "example_word": "பந்து", "example_meaning": "Ball", "phonetics": ["indh", "nth", "panthu", "ந்"]},
    {"letter": "ப்", "transliteration": "ip", "example_word": "கப்பல்", "example_meaning": "Ship", "phonetics": ["ip", "p", "kappal", "ப்"]},
    {"letter": "ம்", "transliteration": "im", "example_word": "மரம்", "example_meaning": "Tree", "phonetics": ["im", "m", "maram", "ம்"]},
    {"letter": "ய்", "transliteration": "iy", "example_word": "பாய்", "example_meaning": "Mat", "phonetics": ["iy", "y", "paai", "pay", "ய்"]},
    {"letter": "ர்", "transliteration": "ir", "example_word": "தேர்", "example_meaning": "Chariot", "phonetics": ["ir", "r", "ther", "ர்"]},
    {"letter": "ல்", "transliteration": "il", "example_word": "சேவல்", "example_meaning": "Rooster", "phonetics": ["il", "l", "seval", "ல்"]},
    {"letter": "வ்", "transliteration": "iv", "example_word": "செவ்வந்தி", "example_meaning": "Chrysanthemum", "phonetics": ["iv", "v", "sevvanthi", "வ்"]},
    {"letter": "ழ்", "transliteration": "izh", "example_word": "யாழ்", "example_meaning": "Yazh (Lute)", "phonetics": ["izh", "zh", "yaazh", "yazh", "ழ்"]},
    {"letter": "ள்", "transliteration": "ill", "example_word": "வாள்", "example_meaning": "Sword", "phonetics": ["ill", "ll", "vaal", "val", "ள்"]},
    {"letter": "ற்", "transliteration": "itr", "example_word": "வெற்றிலை", "example_meaning": "Betel leaf", "phonetics": ["itr", "tr", "vetrilai", "ற்"]},
    {"letter": "ன்", "transliteration": "in", "example_word": "மான்", "example_meaning": "Deer", "phonetics": ["in", "n", "maan", "man", "ன்"]},
]

# 1 Ayutha Letter
AYUTHA_LETTER = [
    {"letter": "ஃ", "transliteration": "ak", "example_word": "எஃகு", "example_meaning": "Steel", "phonetics": ["ak", "akku", "ehgu", "ehku", "ஃ"]}
]

# Consonant bases & Vowel suffixes for generating 216 Uyir-Mei letters
CONSONANT_BASES = ["க", "ங", "ச", "ஞ", "ட", "ண", "த", "ந", "ப", "ம", "ய", "ர", "ல", "வ", "ழ", "ள", "ற", "ன"]
VOWEL_SIGNS = [
    ("", "a"), ("ா", "aa"), ("ி", "i"), ("ீ", "ee"), ("ு", "u"), ("ூ", "oo"),
    ("ெ", "e"), ("ே", "ae"), ("ை", "ai"), ("ொ", "o"), ("ோ", "oa"), ("ௌ", "au")
]

def generate_all_letters() -> List[Dict[str, Any]]:
    all_letters = []
    order = 1
    
    # 1. Uyir (12)
    for idx, item in enumerate(UYIR_LETTERS):
        all_letters.append({
            "id": f"uyir_{idx+1}",
            "order": order,
            "letter": item["letter"],
            "category": "uyir",
            "category_ta": "உயிரெழுத்துக்கள்",
            "transliteration": item["transliteration"],
            "example_word": f"{item['example_word']} ({item['example_meaning']})",
            "example_word_ta": item["example_word"],
            "phonetics": item["phonetics"]
        })
        order += 1

    # 2. Mei (18)
    for idx, item in enumerate(MEI_LETTERS):
        all_letters.append({
            "id": f"mei_{idx+1}",
            "order": order,
            "letter": item["letter"],
            "category": "mei",
            "category_ta": "மெய்யெழுத்துக்கள்",
            "transliteration": item["transliteration"],
            "example_word": f"{item['example_word']} ({item['example_meaning']})",
            "example_word_ta": item["example_word"],
            "phonetics": item["phonetics"]
        })
        order += 1

    # 3. Uyir-Mei (216)
    um_idx = 1
    for c_idx, c in enumerate(CONSONANT_BASES):
        for v_idx, (sign, v_sound) in enumerate(VOWEL_SIGNS):
            composed = f"{c}{sign}" if sign else c
            # NFC normalization
            composed = unicodedata.normalize('NFC', composed)
            all_letters.append({
                "id": f"uyir_mei_{um_idx}",
                "order": order,
                "letter": composed,
                "category": "uyir_mei",
                "category_ta": "உயிர்மெய்யெழுத்துக்கள்",
                "transliteration": f"{c}{v_sound}",
                "example_word": f"{composed} - எழுத்துப் பயிற்சி",
                "example_word_ta": composed,
                "phonetics": [composed, f"{c}{v_sound}"]
            })
            um_idx += 1
            order += 1

    # 4. Ayutham (1)
    for item in AYUTHA_LETTER:
        all_letters.append({
            "id": "aayutham_1",
            "order": order,
            "letter": item["letter"],
            "category": "aayutham",
            "category_ta": "ஆயுத எழுத்து",
            "transliteration": item["transliteration"],
            "example_word": f"{item['example_word']} ({item['example_meaning']})",
            "example_word_ta": item["example_word"],
            "phonetics": item["phonetics"]
        })
        order += 1

    return all_letters

ALL_TAMIL_LETTERS = generate_all_letters()
LETTERS_BY_ID = {l["id"]: l for l in ALL_TAMIL_LETTERS}

def normalize_text(text: str) -> str:
    """Normalize Unicode NFC, strip punctuation, spaces, and case."""
    if not text:
        return ""
    text = unicodedata.normalize('NFC', text)
    # Remove punctuation & extra whitespace
    text = re.sub(r'[^\w\s\u0B80-\u0BFF]', '', text)
    return text.strip().lower()

def levenshtein_similarity(s1: str, s2: str) -> float:
    """Compute string similarity ratio between 0.0 and 1.0."""
    if not s1 and not s2:
        return 1.0
    if not s1 or not s2:
        return 0.0
    m, n = len(s1), len(s2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            cost = 0 if s1[i - 1] == s2[j - 1] else 1
            dp[i][j] = min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    dist = dp[m][n]
    max_len = max(m, n)
    return 1.0 - (dist / max_len)

class LetterService:
    @staticmethod
    def get_all_letters(category: Optional[str] = None) -> List[Dict[str, Any]]:
        if category:
            return [l for l in ALL_TAMIL_LETTERS if l["category"] == category]
        return ALL_TAMIL_LETTERS

    @staticmethod
    def get_letter_by_id(letter_id: str) -> Optional[Dict[str, Any]]:
        return LETTERS_BY_ID.get(letter_id)

    @classmethod
    def validate_pronunciation(
        cls,
        letter_id: str,
        spoken_text: Optional[str],
        alternatives: List[str]
    ) -> Tuple[bool, float, Optional[str]]:
        letter_obj = LETTERS_BY_ID.get(letter_id)
        if not letter_obj:
            return False, 0.0, None

        candidates = []
        if spoken_text:
            candidates.append(normalize_text(spoken_text))
        for alt in alternatives:
            candidates.append(normalize_text(alt))

        if not candidates:
            return False, 0.0, None

        # Accepted target tokens
        target_tokens = [
            normalize_text(letter_obj["letter"]),
            normalize_text(letter_obj["transliteration"]),
            normalize_text(letter_obj["example_word_ta"])
        ]
        for p in letter_obj.get("phonetics", []):
            target_tokens.append(normalize_text(p))

        best_score = 0.0
        best_match = None

        for cand in candidates:
            if not cand:
                continue
            for target in target_tokens:
                if not target:
                    continue
                # Exact or substring match (e.g. child said "Amma" or the letter "அ" is inside sentence)
                if cand == target or target in cand or cand in target:
                    return True, 1.0, cand

                # Fuzzy similarity with child-friendly threshold (>= 0.60)
                sim = levenshtein_similarity(cand, target)
                if sim > best_score:
                    best_score = sim
                    best_match = cand

        # If similarity meets lenient threshold (child speech allowance)
        if best_score >= 0.60:
            return True, round(best_score, 2), best_match

        return False, round(best_score, 2), best_match

    @classmethod
    async def get_user_letters_progress(cls, user_id: str) -> List[Dict[str, Any]]:
        letter_col = db_manager.get_collection("letter_progress")
        cursor = await letter_col.find({"user_id": user_id})
        docs = await cursor.to_list(300)
        progress_dict = {d["letter_id"]: d for d in docs}

        result = []
        # Uyir_1 is always unlocked by default
        has_any_completed = False

        for idx, letter in enumerate(ALL_TAMIL_LETTERS):
            lid = letter["id"]
            rec = progress_dict.get(lid)
            if rec:
                status = rec.get("status", "locked")
                accuracy = rec.get("accuracy_score", 0.0)
                attempts = rec.get("attempts", 0)
                completed_at = rec.get("completed_at")
            else:
                # First letter of uyir is unlocked by default
                status = "unlocked" if idx == 0 else "locked"
                accuracy = 0.0
                attempts = 0
                completed_at = None

            result.append({
                **letter,
                "status": status,
                "accuracy_score": accuracy,
                "attempts": attempts,
                "completed_at": completed_at
            })

        return result

    @classmethod
    async def verify_and_unlock(
        cls,
        user_id: str,
        letter_id: str,
        spoken_text: Optional[str],
        alternatives: List[str]
    ) -> Dict[str, Any]:
        is_correct, score, matched = cls.validate_pronunciation(letter_id, spoken_text, alternatives)
        letter_col = db_manager.get_collection("letter_progress")
        rewards_col = db_manager.get_collection("rewards")

        letter_obj = LETTERS_BY_ID.get(letter_id)
        if not letter_obj:
            return {"is_correct": False, "accuracy_score": 0.0, "feedback_en": "Letter not found", "feedback_ta": "எழுத்து கிடைக்கவில்லை"}

        next_letter_id = None
        stars_earned = 0
        tokens_earned = 0
        new_badge = None

        if is_correct:
            stars_earned = 1
            tokens_earned = 10
            # Mark current letter as completed
            await letter_col.update_one(
                {"user_id": user_id, "letter_id": letter_id},
                {
                    "$set": {
                        "status": "completed",
                        "accuracy_score": score,
                        "audio_verified": True,
                        "completed_at": datetime.utcnow().isoformat()
                    },
                    "$inc": {"attempts": 1}
                },
                upsert=True
            )

            # Find next letter to unlock
            curr_order = letter_obj["order"]
            next_order = curr_order + 1
            next_letter = next((l for l in ALL_TAMIL_LETTERS if l["order"] == next_order), None)

            if next_letter:
                next_letter_id = next_letter["id"]
                # Unlock next letter if it's currently locked
                existing_next = await letter_col.find_one({"user_id": user_id, "letter_id": next_letter_id})
                if not existing_next or existing_next.get("status") == "locked":
                    await letter_col.update_one(
                        {"user_id": user_id, "letter_id": next_letter_id},
                        {
                            "$set": {
                                "status": "unlocked",
                                "accuracy_score": 0.0,
                                "attempts": 0
                            }
                        },
                        upsert=True
                    )

            # Update rewards
            rewards = await rewards_col.find_one({"user_id": user_id})
            if not rewards:
                rewards = {"user_id": user_id, "total_stars": 0, "total_tokens": 50, "badges": []}
                await rewards_col.insert_one(rewards)

            new_stars = rewards.get("total_stars", 0) + stars_earned
            new_tokens = rewards.get("total_tokens", 0) + tokens_earned
            await rewards_col.update_one(
                {"user_id": user_id},
                {"$set": {"total_stars": new_stars, "total_tokens": new_tokens}}
            )

            # Check category badges (e.g. Uyir Master if all 12 completed)
            completed_letters = await (await letter_col.find({"user_id": user_id, "status": "completed"})).to_list(300)
            completed_ids = {c["letter_id"] for c in completed_letters}

            uyir_ids = {f"uyir_{i+1}" for i in range(12)}
            if uyir_ids.issubset(completed_ids):
                # Uyir Master Badge
                from app.services.gamification_service import AVAILABLE_BADGES
                existing_badges = {b.get("id") for b in rewards.get("badges", [])}
                if "uyir_master" not in existing_badges:
                    badge = next((b for b in AVAILABLE_BADGES if b["id"] == "uyir_master"), None)
                    if badge:
                        new_badge = dict(badge)
                        new_badge["unlocked_at"] = datetime.utcnow().isoformat()
                        await rewards_col.update_one(
                            {"user_id": user_id},
                            {"$push": {"badges": new_badge}}
                        )

            feedback_en = f"Bravo! Excellent pronunciation of '{letter_obj['letter']}'!"
            feedback_ta = f"சபாஷ்! '{letter_obj['letter']}' எழுத்தை மிகச் சரியாக கூறினீர்கள்!"
        else:
            await letter_col.update_one(
                {"user_id": user_id, "letter_id": letter_id},
                {"$inc": {"attempts": 1}},
                upsert=True
            )
            feedback_en = f"Almost there! Listen carefully to '{letter_obj['letter']}' and try again."
            feedback_ta = f"அருகில் வந்துவிட்டீர்கள்! மீண்டும் ஒருமுறை கேட்டு '{letter_obj['letter']}' என்று சொல்லுங்கள்."

        return {
            "is_correct": is_correct,
            "accuracy_score": score,
            "matched_term": matched,
            "feedback_en": feedback_en,
            "feedback_ta": feedback_ta,
            "unlocked_next_letter_id": next_letter_id,
            "stars_earned": stars_earned,
            "tokens_earned": tokens_earned,
            "new_badge": new_badge
        }
