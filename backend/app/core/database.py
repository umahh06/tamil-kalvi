import json
import os
import asyncio
from typing import Dict, Any, List, Optional
import motor.motor_asyncio
from app.core.config import settings

class FallbackCollection:
    """Async MongoDB-like collection wrapper over a local JSON file storage."""
    def __init__(self, name: str, db: "FallbackDatabase"):
        self.name = name
        self.db = db

    async def find_one(self, filter: Dict[str, Any], projection: Optional[Dict[str, int]] = None) -> Optional[Dict[str, Any]]:
        docs = await self.db.get_collection_data(self.name)
        for doc in docs:
            match = True
            for k, v in filter.items():
                if doc.get(k) != v:
                    match = False
                    break
            if match:
                res = dict(doc)
                if projection and projection.get("_id") == 0:
                    res.pop("_id", None)
                return res
        return None

    async def find(self, filter: Optional[Dict[str, Any]] = None, projection: Optional[Dict[str, int]] = None) -> "FallbackCursor":
        docs = await self.db.get_collection_data(self.name)
        results = []
        filter = filter or {}
        for doc in docs:
            match = True
            for k, v in filter.items():
                if doc.get(k) != v:
                    match = False
                    break
            if match:
                res = dict(doc)
                if projection and projection.get("_id") == 0:
                    res.pop("_id", None)
                results.append(res)
        return FallbackCursor(results)

    async def insert_one(self, document: Dict[str, Any]):
        docs = await self.db.get_collection_data(self.name)
        doc_copy = dict(document)
        if "_id" not in doc_copy:
            doc_copy["_id"] = str(len(docs) + 1)
        docs.append(doc_copy)
        await self.db.save_collection_data(self.name, docs)
        class InsertResult:
            inserted_id = doc_copy["_id"]
        return InsertResult()

    async def update_one(self, filter: Dict[str, Any], update: Dict[str, Any], upsert: bool = False):
        docs = await self.db.get_collection_data(self.name)
        matched_idx = -1
        for idx, doc in enumerate(docs):
            match = True
            for k, v in filter.items():
                if doc.get(k) != v:
                    match = False
                    break
            if match:
                matched_idx = idx
                break

        if matched_idx >= 0:
            target = dict(docs[matched_idx])
            if "$set" in update:
                for k, v in update["$set"].items():
                    target[k] = v
            if "$inc" in update:
                for k, v in update["$inc"].items():
                    target[k] = target.get(k, 0) + v
            docs[matched_idx] = target
            await self.db.save_collection_data(self.name, docs)
            return {"matched_count": 1, "modified_count": 1}
        elif upsert:
            new_doc = dict(filter)
            if "$set" in update:
                new_doc.update(update["$set"])
            if "$inc" in update:
                for k, v in update["$inc"].items():
                    new_doc[k] = v
            if "_id" not in new_doc:
                new_doc["_id"] = str(len(docs) + 1)
            docs.append(new_doc)
            await self.db.save_collection_data(self.name, docs)
            return {"matched_count": 0, "modified_count": 1, "upserted_id": new_doc["_id"]}
        return {"matched_count": 0, "modified_count": 0}

    async def delete_many(self, filter: Dict[str, Any]):
        docs = await self.db.get_collection_data(self.name)
        new_docs = []
        count = 0
        for doc in docs:
            match = True
            for k, v in filter.items():
                if doc.get(k) != v:
                    match = False
                    break
            if match:
                count += 1
            else:
                new_docs.append(doc)
        await self.db.save_collection_data(self.name, new_docs)
        return {"deleted_count": count}

class FallbackCursor:
    def __init__(self, items: List[Dict[str, Any]]):
        self.items = items

    async def to_list(self, length: Optional[int] = None) -> List[Dict[str, Any]]:
        if length is not None:
            return self.items[:length]
        return self.items

class FallbackDatabase:
    def __init__(self, filepath: str):
        self.filepath = filepath
        self._lock = asyncio.Lock()
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        if not os.path.exists(filepath):
            with open(filepath, "w", encoding="utf-8") as f:
                json.dump({}, f)

    async def get_collection_data(self, col_name: str) -> List[Dict[str, Any]]:
        async with self._lock:
            try:
                with open(self.filepath, "r", encoding="utf-8") as f:
                    data = json.load(f)
                    return data.get(col_name, [])
            except Exception:
                return []

    async def save_collection_data(self, col_name: str, items: List[Dict[str, Any]]):
        async with self._lock:
            try:
                data = {}
                if os.path.exists(self.filepath):
                    with open(self.filepath, "r", encoding="utf-8") as f:
                        data = json.load(f)
                data[col_name] = items
                with open(self.filepath, "w", encoding="utf-8") as f:
                    json.dump(data, f, ensure_ascii=False, indent=2)
            except Exception as e:
                print(f"Error saving to fallback db: {e}")

    def __getitem__(self, name: str) -> FallbackCollection:
        return FallbackCollection(name, self)

class DatabaseManager:
    client: Optional[motor.motor_asyncio.AsyncIOMotorClient] = None
    db: Any = None
    is_mongo_active: bool = False

    async def connect(self):
        try:
            # Attempt MongoDB connection with 2 second timeout
            test_client = motor.motor_asyncio.AsyncIOMotorClient(
                settings.MONGODB_URI,
                serverSelectionTimeoutMS=2000
            )
            await test_client.server_info()
            self.client = test_client
            self.db = self.client[settings.DATABASE_NAME]
            self.is_mongo_active = True
            print(f"[DB] Connected to MongoDB at {settings.MONGODB_URI}")
        except Exception as e:
            print("[DB] MongoDB not reachable on local port. Using persistent local JSON database fallback.")
            store_path = os.path.join(os.path.dirname(__file__), "..", "..", "data", "store.json")
            self.db = FallbackDatabase(store_path)
            self.is_mongo_active = False

    async def disconnect(self):
        if self.client:
            self.client.close()
            print("MongoDB connection closed.")

    def get_collection(self, name: str):
        if self.is_mongo_active:
            return self.db[name]
        return self.db[name]

db_manager = DatabaseManager()

def get_db():
    return db_manager.db
