import os
from motor.motor_asyncio import AsyncIOMotorClient

MONGODB_URI = os.getenv("MONGODB_URI", "")
DB_NAME = os.getenv("DB_NAME", "livewell")

if not MONGODB_URI:
    # Placeholder for local dev; user should set real Atlas URI in env
    MONGODB_URI = "mongodb://localhost:27017"

client = AsyncIOMotorClient(MONGODB_URI)
db = client[DB_NAME]
users_collection = db["users"]


