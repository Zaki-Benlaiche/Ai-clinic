from app.schemas.user import UserCreate, UserRead, UserLogin, Token
from app.schemas.patient import PatientCreate, PatientRead, PatientUpdate
from app.schemas.doctor import DoctorCreate, DoctorRead, DoctorUpdate
from app.schemas.appointment import AppointmentCreate, AppointmentRead, AppointmentUpdate

__all__ = [
    "UserCreate", "UserRead", "UserLogin", "Token",
    "PatientCreate", "PatientRead", "PatientUpdate",
    "DoctorCreate", "DoctorRead", "DoctorUpdate",
    "AppointmentCreate", "AppointmentRead", "AppointmentUpdate",
]
