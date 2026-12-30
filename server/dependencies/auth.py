from core.database import get_db, User
from sqlalchemy.orm import Session
from fastapi import Depends, Request, HTTPException, status
from core.security import verify_access_token
from sqlalchemy import select

def get_current_user(request: Request, db: Session = Depends(get_db)):
    access_token = request.cookies.get("access_token")
    
    if not access_token:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="توکن شما وجود ندارد. لطفاً مجدداً وارد شوید."
        )

    validate_token = verify_access_token(access_token)

    if not validate_token:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="توکن شما وجود ندارد. لطفاً مجدداً وارد شوید."
        )

    sub = validate_token.get("sub")

    if not sub or not isinstance(sub, str):
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="توکن شما وجود ندارد. لطفاً مجدداً وارد شوید."
        )

    if not sub.isascii() or not sub.isdigit():
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="توکن شما وجود ندارد. لطفاً مجدداً وارد شوید."
        )

    user_id = int(sub)

    if user_id <= 0:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="توکن شما وجود ندارد. لطفاً مجدداً وارد شوید."
        )

    stmt = select(User).where(
        User.id == user_id
    )

    user = db.scalar(stmt)

    if not user:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="کاربر پیدا نشد.لطفا مجددا وارد شوید."
        )

    if user.status == "inactive":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="دسترسی شما به حساب کاربری محدود شده است. لطفاً با پشتیبانی تماس بگیرید."
        )

    return user

def require_role(required_role: str):
    def role_checker(current_user: User = Depends(get_current_user)):
        if current_user.role == required_role:
            return current_user

        else:
            raise HTTPException(
                status.HTTP_403_FORBIDDEN,
                detail= "شما مجاز به ثبت این درخواست نیستید."
            )

    return role_checker