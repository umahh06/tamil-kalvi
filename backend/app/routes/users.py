from fastapi import APIRouter, HTTPException, Depends
from datetime import datetime
import uuid
from app.core.database import db_manager
from app.models.user import UserCreate, UserUpdate, UserResponse
from app.services.gamification_service import GamificationService

router = APIRouter(prefix="/users", tags=["Users"])

@router.post("", response_model=UserResponse)
async def create_user(user_in: UserCreate):
    users_col = db_manager.get_collection("users")
    user_id = str(uuid.uuid4())[:8]
    now = datetime.utcnow().isoformat()
    doc = {
        "_id": user_id,
        "id": user_id,
        "name": user_in.name.strip(),
        "avatar": user_in.avatar or "tiger",
        "age": user_in.age or 6,
        "parent_pin": user_in.parent_pin,
        "created_at": now,
        "updated_at": now
    }
    await users_col.insert_one(doc)
    # Initialize rewards with welcome bonus
    await GamificationService.get_or_create_rewards(user_id)
    return UserResponse(
        id=user_id,
        name=doc["name"],
        avatar=doc["avatar"],
        age=doc["age"],
        has_pin=bool(doc["parent_pin"]),
        created_at=datetime.fromisoformat(now),
        updated_at=datetime.fromisoformat(now)
    )

@router.get("", response_model=list[UserResponse])
async def list_users():
    users_col = db_manager.get_collection("users")
    cursor = await users_col.find({})
    docs = await cursor.to_list(100)
    return [
        UserResponse(
            id=d.get("id", str(d.get("_id"))),
            name=d.get("name", "Child"),
            avatar=d.get("avatar", "tiger"),
            age=d.get("age", 6),
            has_pin=bool(d.get("parent_pin")),
            created_at=datetime.fromisoformat(d.get("created_at", datetime.utcnow().isoformat())),
            updated_at=datetime.fromisoformat(d.get("updated_at", datetime.utcnow().isoformat()))
        )
        for d in docs
    ]

@router.get("/{user_id}", response_model=UserResponse)
async def get_user(user_id: str):
    users_col = db_manager.get_collection("users")
    doc = await users_col.find_one({"$or": [{"id": user_id}, {"_id": user_id}]})
    if not doc:
        # Create default child profile on-the-fly for smooth demonstration
        now = datetime.utcnow().isoformat()
        doc = {
            "_id": user_id,
            "id": user_id,
            "name": "இளவேந்தன் (Ilaventhan)",
            "avatar": "tiger",
            "age": 7,
            "parent_pin": None,
            "created_at": now,
            "updated_at": now
        }
        await users_col.insert_one(doc)
        await GamificationService.get_or_create_rewards(user_id)

    return UserResponse(
        id=doc.get("id", str(doc.get("_id"))),
        name=doc.get("name", "Child"),
        avatar=doc.get("avatar", "tiger"),
        age=doc.get("age", 6),
        has_pin=bool(doc.get("parent_pin")),
        created_at=datetime.fromisoformat(doc.get("created_at", datetime.utcnow().isoformat())),
        updated_at=datetime.fromisoformat(doc.get("updated_at", datetime.utcnow().isoformat()))
    )

@router.put("/{user_id}", response_model=UserResponse)
async def update_user(user_id: str, update_in: UserUpdate):
    users_col = db_manager.get_collection("users")
    doc = await users_col.find_one({"$or": [{"id": user_id}, {"_id": user_id}]})
    if not doc:
        raise HTTPException(status_code=404, detail="User not found")

    updates = {"updated_at": datetime.utcnow().isoformat()}
    if update_in.name is not None:
        updates["name"] = update_in.name.strip()
    if update_in.avatar is not None:
        updates["avatar"] = update_in.avatar
    if update_in.age is not None:
        updates["age"] = update_in.age
    if update_in.parent_pin is not None:
        updates["parent_pin"] = update_in.parent_pin

    await users_col.update_one({"$or": [{"id": user_id}, {"_id": user_id}]}, {"$set": updates})
    updated_doc = await users_col.find_one({"$or": [{"id": user_id}, {"_id": user_id}]})
    return UserResponse(
        id=user_id,
        name=updated_doc.get("name"),
        avatar=updated_doc.get("avatar"),
        age=updated_doc.get("age"),
        has_pin=bool(updated_doc.get("parent_pin")),
        created_at=datetime.fromisoformat(updated_doc.get("created_at")),
        updated_at=datetime.fromisoformat(updated_doc.get("updated_at"))
    )

@router.post("/{user_id}/reset")
async def reset_user_progress(user_id: str, pin: str = ""):
    users_col = db_manager.get_collection("users")
    doc = await users_col.find_one({"$or": [{"id": user_id}, {"_id": user_id}]})
    if doc and doc.get("parent_pin"):
        if pin != doc["parent_pin"]:
            raise HTTPException(status_code=403, detail="Invalid parent PIN")

    # Reset progress, rewards, letters
    progress_col = db_manager.get_collection("progress")
    rewards_col = db_manager.get_collection("rewards")
    letters_col = db_manager.get_collection("letter_progress")

    await progress_col.delete_many({"user_id": user_id})
    await letters_col.delete_many({"user_id": user_id})
    await rewards_col.update_one(
        {"user_id": user_id},
        {
            "$set": {
                "total_stars": 0,
                "total_tokens": 50,
                "completed_levels_count": 0,
                "badges": [],
                "achievements": [],
                "updated_at": datetime.utcnow().isoformat()
            }
        },
        upsert=True
    )
    return {"status": "success", "message": "User progress has been reset successfully."}
