from datetime import datetime
from typing import Optional
from sqlmodel import Field, SQLModel

class User(SQLModel, table=True):
    """
    Reflected User model from Better Auth.
    We don't manage this table, but we need to reference it.
    Better Auth creates tables 'user', 'session', etc.
    """
    __tablename__ = "user" # Ensure this matches Better Auth's table name
    
    id: str = Field(primary_key=True)
    name: str
    email: str
    emailVerified: bool
    image: Optional[str] = None
    createdAt: datetime
    updatedAt: datetime

class Session(SQLModel, table=True):
    """
    Reflected Session model from Better Auth.
    """
    __tablename__ = "session"
    
    id: str = Field(primary_key=True)
    userId: str = Field(index=True)
    token: str = Field(unique=True, index=True)
    expiresAt: datetime
    ipAddress: Optional[str] = None
    userAgent: Optional[str] = None
    createdAt: datetime
    updatedAt: datetime

class Todo(SQLModel, table=True):
    """
    Todo model managed by Python backend.
    """
    id: Optional[int] = Field(default=None, primary_key=True)
    title: str
    is_complete: bool = Field(default=False)
    user_id: str = Field(index=True) # Foreign Key concept, loose coupling for now
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class TodoCreate(SQLModel):
    title: str

class TodoUpdate(SQLModel):
    title: Optional[str] = None
    is_complete: Optional[bool] = None

