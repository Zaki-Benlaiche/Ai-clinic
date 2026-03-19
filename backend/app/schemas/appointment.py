from pydantic import BaseModel
from typing import Optional
from datetime import datetime
from app.models.appointment import AppointmentStatus, AppointmentType


class AppointmentBase(BaseModel):
    patient_id: int
    doctor_id: int
    scheduled_at: datetime
    duration_minutes: int = 30
    appointment_type: AppointmentType = AppointmentType.in_person
    reason: Optional[str] = None


class AppointmentCreate(AppointmentBase):
    pass


class AppointmentUpdate(BaseModel):
    scheduled_at: Optional[datetime] = None
    duration_minutes: Optional[int] = None
    status: Optional[AppointmentStatus] = None
    appointment_type: Optional[AppointmentType] = None
    reason: Optional[str] = None
    notes: Optional[str] = None
    ai_diagnosis: Optional[str] = None
    ai_recommendations: Optional[str] = None
    prescription: Optional[str] = None


class AppointmentRead(AppointmentBase):
    id: int
    status: AppointmentStatus
    notes: Optional[str] = None
    ai_diagnosis: Optional[str] = None
    ai_recommendations: Optional[str] = None
    prescription: Optional[str] = None
    created_at: Optional[datetime] = None

    class Config:
        from_attributes = True
