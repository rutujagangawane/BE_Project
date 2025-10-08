from fastapi import APIRouter, HTTPException
from models import User
from schemas import UserCreate, UserLogin, UserPublic

router = APIRouter()

@router.post("/signup", response_model=UserPublic)
async def signup(user: UserCreate):
    existing_user = await User.find_by_email(user.email)
    if existing_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    try:
        new_user = await User.create_user(user.username, user.email, user.password)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))
    return UserPublic(username=new_user["username"], email=new_user["email"])


@router.post("/login")
async def login(user: UserLogin):
    db_user = await User.find_by_email(user.email)
    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid email or password")
    
    is_valid = await User.verify_password(user.password, db_user["password"])
    if not is_valid:
        raise HTTPException(status_code=400, detail="Invalid email or password")
    
    # Here you can create a JWT token if needed
    return {"message": "Login successful", "user": {"username": db_user["username"], "email": db_user["email"]}}
