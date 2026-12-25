from fastapi import APIRouter, Depends, status, HTTPException
from schema.user import UserRegister
from core.database import get_db, User
from sqlalchemy.orm import Session
from sqlalchemy import select

router = APIRouter(
    prefix= "/auth",
    tags=["Authentication"]
)

@router.post("/register", status_code=status.HTTP_201_CREATED)
def register_user(data: UserRegister, db: Session = Depends(get_db)):
    stmt = select(User).where(User.phone == data.phone)

    exists = db.execute(stmt).scalar_one_or_none()

    if exists:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="کاربری با این شماره قبلا ثبت نام کرده است.")
    return