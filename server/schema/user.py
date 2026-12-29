from pydantic import BaseModel, model_validator, field_validator, ConfigDict
import re


class User(BaseModel):
    phone: str
    
    @field_validator("phone")
    @classmethod
    def validate_phone_number(cls, value):
        pattern = r"^09\d{9}$"

        if not re.fullmatch(pattern, value):
            raise ValueError("phone number is invalid!")

        return value

class UserRegister(User):
    full_name: str
    email: str | None = None
    password: str
    confirm_password: str

    @model_validator(mode="after")
    def validate_user_passwords(self):
        if self.password != self.confirm_password:
            raise ValueError("passwords does not match!")
        return self

    @field_validator("full_name")
    @classmethod
    def validate_full_name(cls, value):
        value = value.strip()

        pattern = r"^[a-zA-Zآ-ی\s‌]{3,50}$"
        
        if not re.fullmatch(pattern, value):
            raise ValueError("full name pattern is invalid!")

        return value
    
    @field_validator("password")
    @classmethod
    def validate_password(cls, value):
        pattern = r"^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!$#@]).{8,}$"
        
        if not re.fullmatch(pattern, value):
            raise ValueError("password pattern is invalid!")

        return value

class UserResponse(User):
    model_config = ConfigDict(from_attributes=True)
    
    id: int
    full_name: str
    email: str | None = None
    role: str
    status: str

class UserLogin(User):
    password: str
    remember: bool = False

class UserForgotPassword(User):
    pass

class UserResetPassword(User):
    new_password: str
    confirm_password: str

    @field_validator("new_password")
    @classmethod
    def validate_password(cls, value):
        pattern = r"^(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[!$#@]).{8,}$"
        
        if not re.fullmatch(pattern, value):
            raise ValueError("password pattern is invalid!")

        return value

    @model_validator(mode="after")
    def validate_user_passwords(self):
        if self.new_password != self.confirm_password:
            raise ValueError("passwords does not match!")
        return self
    