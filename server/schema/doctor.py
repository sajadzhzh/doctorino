from pydantic import BaseModel, field_validator, ConfigDict
import re

class DoctorApplicationCreate(BaseModel):
    medical_license_number: str
    specialty_id: int
    degree: str
    clinic_name: str
    clinic_phone: str
    clinic_address: str

    @field_validator("clinic_phone")
    @classmethod
    def validate_clinic_phone(cls, value):
        pattern = r"^0\d{10}$"

        if not re.fullmatch(pattern, value):
            raise ValueError("phone number is invalid!")

        return value
    
    @field_validator("medical_license_number")
    @classmethod
    def validate_medical_license_number(cls, value):

        if len(value.strip()) <= 0:
            raise ValueError("medical license number is invalid!")

        return value
    
    @field_validator("specialty_id")
    @classmethod
    def validate_specialty_id(cls, value):

        if value <= 0:
            raise ValueError("specialty id is invalid!")

        return value
    
    @field_validator("clinic_name")
    @classmethod
    def validate_clinic_name(cls, value):

        if len(value.strip()) <= 0:
            raise ValueError("clinic name is invalid!")

        return value
    
    @field_validator("clinic_address")
    @classmethod
    def validate_clinic_address(cls, value):

        if len(value.strip()) <= 0:
            raise ValueError("clinic address is invalid!")

        return value
    
    @field_validator("degree")
    @classmethod
    def validate_degree(cls, value):

        if len(value.strip()) <= 0:
            raise ValueError("degree is invalid!")

        return value

    