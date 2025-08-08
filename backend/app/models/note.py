from sqlalchemy import Column, String, DateTime, ForeignKey
from datetime import datetime
import uuid

from app.database import Base


class Note(Base):
    __tablename__ = "notes"

    note_id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    note_title = Column(String, nullable=False)
    note_content = Column(String, nullable=False)
    created_on = Column(DateTime, default=datetime.utcnow)
    last_update = Column(DateTime, default=datetime.utcnow)
    user_id = Column(String, ForeignKey("users.user_id"), nullable=False)
