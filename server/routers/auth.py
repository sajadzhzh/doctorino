from fastapi import APIRouter, Depends, status, HTTPException, Response, Request
from schema.user import UserRegister, UserResponse, UserLogin, UserForgotPassword, UserResetPassword
from core.database import get_db, User
from sqlalchemy.orm import Session
from sqlalchemy import select
from datetime import timedelta, datetime, timezone
from core.security import create_access_token, verify_access_token, hash_password, verify_password
from core.reset_password import reset_requests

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
def login_user(data: UserLogin, response: Response, db: Session = Depends(get_db)):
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

    token = create_access_token(
            user_id= user.id,
            expires_delta= timedelta(days=30 if data.remember else 1)
        )

    response.set_cookie(
        key="access_token",
        value= token,
        httponly=True,
        samesite="lax",
        secure= False,
        path="/",
        max_age = 30 * 24 * 60 * 60 if data.remember else None
    )

    return {
        "detail": "خوش آمدید",
        "user": {
            "id": user.id,
            "full_name": user.full_name,
            "role": user.role,
        }
    }

@router.get("/me", status_code=status.HTTP_200_OK, response_model= UserResponse)
def authenticate_user(request: Request, db: Session = Depends(get_db)):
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

@router.post("/logout")
def user_logout(response: Response):
    response.delete_cookie(
        key="access_token",
        path="/"
    )

    return {
        "detail": "با موفقیت از حساب خارج شدید."
    }

@router.post("/forgot-password", status_code=status.HTTP_200_OK)
def user_forgot_password(data: UserForgotPassword, db: Session = Depends(get_db)):
    stmt = select(User).where(
        User.phone == data.phone
    )

    user = db.scalar(stmt)

    if not user:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="اگر حسابی با این شماره وجود داشته باشد، مراحل بازیابی رمز عبور انجام خواهد شد."
        )

    reset_requests.update({
        data.phone:{
            "requested_at": datetime.now(timezone.utc)
        }
    })

    return{
        "detail": "اگر حسابی با این شماره وجود داشته باشد، مراحل بازیابی رمز عبور انجام خواهد شد."
    }    

@router.post("/reset-password")
def user_reset_password(data: UserResetPassword, db: Session = Depends(get_db)):
    stmt = select(User).where(
        User.phone == data.phone
    )

    user = db.scalar(stmt)

    if not user:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="کاربر پیدا نشد.لطفا مجددا وارد شوید."
        )

    reset_request = reset_requests.get(data.phone)

    if not reset_request:
        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="کاربر پیدا نشد.لطفا مجددا وارد شوید."
        )

    requested_at = reset_request["requested_at"]
    elapsed = datetime.now(timezone.utc) - requested_at

    if elapsed >= timedelta(minutes=15):
        reset_requests.pop(data.phone, None)

        raise HTTPException(
            status.HTTP_401_UNAUTHORIZED, 
            detail="مدت زمان مجاز تعویض رمز 15 دقیقه می باشد. لطفا مجدداً از ابتدا اقدام کنید."
        )

    user.password = hash_password(data.new_password)

    db.commit()

    reset_requests.pop(data.phone, None)

    return{
        "detail": "رمز عبور شما با موفقیت تغییر کرد."
    }