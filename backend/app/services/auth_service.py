from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.schemas.user_schema import UserRegister, UserLogin, UserUpdate
from app.models.user import User
from app.utils.password import hash_password, verify_password
from app.utils.jwt_handler import create_access_token

class AuthService:
    @staticmethod
    def register_user(user_data: UserRegister, db: Session) -> dict:
        existing_user = db.query(User).filter(User.email == user_data.email).first()
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        
        hashed_pw = hash_password(user_data.password)
        new_user = User(
            full_name=user_data.full_name,
            email=user_data.email,
            password=hashed_pw
        )
        db.add(new_user)
        db.commit()
        db.refresh(new_user)
        
        token = create_access_token({"user_id": new_user.id, "email": new_user.email})
        return {
            "success": True,
            "access_token": token,
            "token_type": "bearer",
            "user": new_user
        }
        
    @staticmethod
    def login_user(user_data: UserLogin, db: Session) -> dict:
        user = db.query(User).filter(User.email == user_data.email).first()
        if not user or not verify_password(user_data.password, user.password):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid credentials"
            )
            
        token = create_access_token({"user_id": user.id, "email": user.email})
        return {
            "success": True,
            "access_token": token,
            "token_type": "bearer",
            "user": user
        }

    @staticmethod
    def get_profile(user_id: int, db: Session) -> User:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
        return user

    @staticmethod
    def update_profile(user_id: int, update_data: UserUpdate, db: Session) -> User:
        user = db.query(User).filter(User.id == user_id).first()
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")
        
        if update_data.full_name is not None:
            user.full_name = update_data.full_name
            
        db.commit()
        db.refresh(user)
        return user