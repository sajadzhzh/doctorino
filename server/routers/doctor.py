from fastapi import APIRouter, status, HTTPException, Response, Depends
from schema.doctor import DoctorApplicationCreate
from sqlalchemy.orm import Session
from core.database import get_db
from models.models import User, DoctorApplication, Specialty
from dependencies.auth import require_role
from sqlalchemy import select

router = APIRouter(
    prefix= "/doctors",
    tags= ["Doctors"]
)

@router.post("/apply", status_code=status.HTTP_201_CREATED)
def apply_for_doctor(
    data: DoctorApplicationCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_role("patient"))
    ):

    stmt = select(DoctorApplication).where(
        DoctorApplication.user_id == current_user.id,
        DoctorApplication.status == "pending"
    )

    existed_request = db.scalar(stmt)

    if existed_request:
        raise HTTPException(
            status.HTTP_409_CONFLICT,
            detail= "شما قبلا درخواست خود را ثبت کرده اید."
        )

    stmt = select(Specialty).where(
        Specialty.id == data.specialty_id
    )

    valid_specialty = db.scalar(stmt)

    if not valid_specialty:
        raise HTTPException(
            status.HTTP_404_NOT_FOUND,
            detail= "تخصص وارد شده معتبر نمی باشد."
        )

    stmt = select(DoctorApplication).where(
        DoctorApplication.medical_license_number == data.medical_license_number
    )

    repeated_medical_license = db.scalar(stmt)

    if repeated_medical_license :
        raise HTTPException(
            status.HTTP_409_CONFLICT,
            detail= "قبلا درخواستی با همین کد نظام پزشکی ثبت شده است."
        )

    new_request = DoctorApplication(
        user_id= current_user.id,
        specialty_id= data.specialty_id,
        medical_license_number= data.medical_license_number,
        degree= data.degree,
        clinic_name= data.clinic_name,
        clinic_phone= data.clinic_phone,
        clinic_address= data.clinic_address,
        status= "pending"
    )

    db.add(new_request)

    try:
        db.commit()
    except Exception:
        db.rollback()
        raise

    return{
        "detail": "درخواست شما با موفقیت ثبت شد."
    }

    