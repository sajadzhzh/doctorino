from fastapi import APIRouter, Depends, status, HTTPException
from schema.user import UserRegister, UserResponse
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