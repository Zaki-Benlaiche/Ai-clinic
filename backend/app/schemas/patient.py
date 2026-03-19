from pydantic import BaseModel
from typing import Optional
from datetime import date, datetime
from app.models.patient import Gender, BloodType


class PatientBase(BaseModel):
    full_name: str
    date_of_birth: Optional[date] = None
    gender: Gender = Gender.other
    phone: Optional[str] = None
    address: Optional[str] = None
    blood_type: BloodType = BloodType.unknown
    medical_history: Optional[str] = None
    allergies: Optional[str] = None
    emergency_contact: Optional[str] = None


class PatientCreate(PatientBase):
    user_id: int


class PatientUpdate(BaseModel):
    full_name: Optional[str] = None
    date_of_birth: Optional[date] = None
    gender: Optional[Gender] = None
    phone: Optional[str] = None
    address: Optional[str] = None
    blood_type: Optional[BloodType] = None
    medical_history: Optional[str] = None
    allergies: Optional[str] = None
    emergency_contact: Optional[str] = None


class PatientRead(PatientBase):
    id: int
    user_id: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
