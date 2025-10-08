from database import users_collection
from bson.objectid import ObjectId
from passlib.hash import bcrypt

class User:
    @staticmethod
    async def create_user(username: str, email: str, password: str):
        if len(password) > 72:
            # bcrypt limitation; enforce friendly error
            raise ValueError("password cannot be longer than 72 bytes, truncate manually if necessary")
        hashed_password = bcrypt.hash(password)
        user = {"username": username, "email": email, "password": hashed_password}
        result = await users_collection.insert_one(user)
        user["_id"] = str(result.inserted_id)
        return user

    @staticmethod
    async def find_by_email(email: str):
        user = await users_collection.find_one({"email": email})
        if user:
            user["_id"] = str(user["_id"])
        return user

    @staticmethod
    async def verify_password(password: str, hashed_password: str):
        if len(password) > 72:
            return False
        return bcrypt.verify(password, hashed_password)
