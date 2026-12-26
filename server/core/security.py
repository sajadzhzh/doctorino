import os
import datetime
from jose import jwt
from dotenv import load_dotenv
from pwdlib import PasswordHash
from jose.exceptions import ExpiredSignatureError, JWTError

load_dotenv()

JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY")
JWT_ALGORITHM = os.getenv("JWT_ALGORITHM", "HS256")

password_hash = PasswordHash.recommended()

def hash_password(entered_password):
    return password_hash.hash(entered_password)

def verify_password(plain_password, hashed_password):
    return password_hash.verify(
        password=plain_password,
        hash=hashed_password
    )

def create_access_token(user_id: int, expires_delta: datetime.timedelta):
    issued_at = datetime.datetime.now(datetime.timezone.utc)
    expiration_time = issued_at + expires_delta

    payload = {
        "sub": str(user_id),
        "iat": issued_at,
        "exp": expiration_time
    }

    token = jwt.encode(
        payload,
        JWT_SECRET_KEY,
        algorithm=JWT_ALGORITHM
    )

    return token

def verify_access_token(token: str):
    try:
        return jwt.decode(token, JWT_SECRET_KEY, algorithms=[JWT_ALGORITHM])
    except ExpiredSignatureError:
        return None
    except JWTError:
        return None
