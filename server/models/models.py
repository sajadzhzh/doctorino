from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import String, DateTime, Enum, Text, ForeignKey
import datetime

class Base(DeclarativeBase):
    pass

class User(Base):
    __tablename__="users"

    id: Mapped[int] = mapped_column(primary_key=True)
    full_name: Mapped[str] = mapped_column(String(50))
    phone: Mapped[str] = mapped_column(String(11), unique=True)
    email: Mapped[str | None] = mapped_column(String,nullable=True)
    password: Mapped[str] = mapped_column(String(255))
    role: Mapped[str] = mapped_column(Enum("patient", "doctor", "admin"))
    status: Mapped[str] = mapped_column(Enum("active", "inactive"))
    created_at: Mapped[datetime.datetime] = mapped_column(DateTime, default=datetime.datetime.now)
    updated_at: Mapped[datetime.datetime] = mapped_column(
        DateTime,
        default=datetime.datetime.now,
        onupdate=datetime.datetime.now
    )

    def __repr__(self):
        return f"{self.role} (id={self.id!r}, fullname={self.full_name!r}, email={self.email!r}, status={self.status!r})"

class Specialty(Base):
    __tablename__="specialties"

    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str] = mapped_column(String(100), unique=True ,nullable=False)

class DoctorApplication(Base):
    __tablename__= "doctor_applications"

    id: Mapped[int] = mapped_column(primary_key=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"))
    specialty_id: Mapped[int] = mapped_column(ForeignKey("specialties.id"))
    medical_license_number: Mapped[str] = mapped_column(String(30), unique=True, nullable=False)
    degree: Mapped[str] = mapped_column(String(100))
    clinic_name: Mapped[str] = mapped_column(String(150))
    clinic_phone: Mapped[str] = mapped_column(String(20))
    clinic_address: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(Enum("pending", "approved", "rejected"), default="pending", nullable=False)
    created_at: Mapped[datetime.datetime] = mapped_column(
        DateTime,
        default=datetime.datetime.now,
        nullable=False
    )
    updated_at: Mapped[datetime.datetime] = mapped_column(
        DateTime,
        default=datetime.datetime.now,
        onupdate=datetime.datetime.now,
        nullable=False
    )


