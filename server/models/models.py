from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import String, DateTime, Enum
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