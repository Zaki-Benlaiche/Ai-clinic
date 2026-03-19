from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, ARRAY
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.core.database import Base


class Doctor(Base):
    __tablename__ = "doctors"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), unique=True, nullable=False)
    full_name = Column(String(255), nullable=False)
    specialty = Column(String(100), nullable=False)
    license_number = Column(String(100), unique=True, nullable=False)
    phone = Column(String(20), nullable=True)
    bio = Column(Text, nullable=True)
    education = Column(Text, nullable=True)
    experience_years = Column(Integer, default=0)
    available_days = Column(String(100), nullable=True)  # e.g. "Mon,Tue,Wed"
    consultation_fee = Column(Integer, default=0)  # in cents
    avatar_url = Column(String(500), nullable=True)
    rating = Column(Integer, default=0)
    total_patients = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    # Relationships
    user = relationship("User", back_populates="doctor")
    appointments = relationship("Appointment", back_populates="doctor")
