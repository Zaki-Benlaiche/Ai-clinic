from pydantic import BaseModel
from typing import Optional
from datetime import datetime


class DoctorBase(BaseModel):
    full_name: str
    specialty: str
    license_number: str
    phone: Optional[str] = None
    bio: Optional[str] = None
    education: Optional[str] = None
    experience_years: int = 0
    available_days: Optional[str] = None
    consultation_fee: int = 0
    avatar_url: Optional[str] = None


class DoctorCreate(DoctorBase):
    user_id: int


class DoctorUpdate(BaseModel):
    full_name: Optional[str] = None
    specialty: Optional[str] = None
    phone: Optional[str] = None
    bio: Optional[str] = None
    education: Optional[str] = None
    experience_years: Optional[int] = None
    available_days: Optional[str] = None
    consultation_fee: Optional[int] = None
    avatar_url: Optional[str] = None


class DoctorRead(DoctorBase):
    id: int
    user_id: int
    rating: int
    total_patients: int
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
