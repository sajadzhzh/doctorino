from fastapi import APIRouter, Depends, status, HTTPException
from schema.user import UserRegister, UserResponse, UserLogin
from core.database import get_db, User
from sqlalchemy.orm import Session
from sqlalchemy import select
from core.security import hash_password, verify_password

router = APIRouter(
    prefix= "/auth",
    tags=["Authentication"]
)

@router.post("/register", status_code=status.HTTP_201_CREATED, response_model=UserResponse)
def register_user(data: UserRegister, db: Session = Depends(get_db)):
    stmt = select(User).where(User.phone == data.phone)

    exists = db.execute(stmt).scalar_one_or_none()

    if exists:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="کاربری با این شماره قبلا ثبت نام کرده است.")

    new_user = User(
        full_name = data.full_name,
        phone = data.phone,
        email = data.email,
        password = hash_password(data.password),
        role = "patient",
        status = "active"
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return new_user

@router.post("/login", status_code= status.HTTP_200_OK)
def login_user(data: UserLogin, db: Session = Depends(get_db)):
    stmt = select(User).where(User.phone == data.phone)
    
    user = db.scalar(stmt)
    
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="شماره تماس یا رمز عبور اشتباه است!"
        )
        
    if not verify_password(plain_password= data.password, hashed_password=user.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="شماره تماس یا رمز عبور اشتباه است!"
        )
        
    if user.status == "inactive":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="دسترسی شما به حساب کاربری محدود شده است. لطفاً با پشتیبانی تماس بگیرید."
        )
    return