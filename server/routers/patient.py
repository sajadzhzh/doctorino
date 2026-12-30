from fastapi import APIRouter, status, HTTPException, Response, Depends
from schema.user import UserResponse
from sqlalchemy.orm import Session
from core.database import get_db
from models.models import User
from dependencies.auth import require_role
from sqlalchemy import select

router = APIRouter(
    prefix= "/patients",
    tags= ["Patients"]
)

@router.get("/me", status_code=status.HTTP_200_OK, response_model= UserResponse)
def get_patient_profile(
    current_user: User = Depends(require_role("patient"))
):
    return current_user