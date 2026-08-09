from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from app.database.database import Base

class Contract(Base):
    __tablename__ = "contracts"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)
    file_name = Column(String(255), nullable=False)       # stored unique filename (UUID)
    original_name = Column(String(255), nullable=False)   # original uploaded filename
    contract_type = Column(String(100), nullable=True)
    uploaded_at = Column(DateTime, default=func.now())
    file_path = Column(String(500), nullable=True)
    file_size = Column(String(50), nullable=True)
    status = Column(String(50), default='uploaded')

    user = relationship('User', back_populates='contracts')
    analysis = relationship('ContractAnalysis', back_populates='contract', uselist=False, cascade='all, delete-orphan')
