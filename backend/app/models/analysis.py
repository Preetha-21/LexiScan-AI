from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, func
from sqlalchemy.orm import relationship
from app.database.database import Base

class ContractAnalysis(Base):
    __tablename__ = "contract_analyses"

    id = Column(Integer, primary_key=True, autoincrement=True)
    contract_id = Column(Integer, ForeignKey('contracts.id'), unique=True, nullable=False)
    summary = Column(Text, nullable=True)
    important_clauses = Column(Text, nullable=True)
    risky_clauses = Column(Text, nullable=True)
    risk_level = Column(String(20), nullable=True)
    explanation = Column(Text, nullable=True)
    questions = Column(Text, nullable=True)
    recommendations = Column(Text, nullable=True)
    created_at = Column(DateTime, default=func.now())

    contract = relationship('Contract', back_populates='analysis')
