from pydantic import BaseModel, field_validator
from typing import Optional, List, Dict, Any
from datetime import datetime
import json

class AnalysisResponse(BaseModel):
    id: int
    contract_id: int
    summary: Optional[str]
    important_clauses: List[str] = []
    risky_clauses: List[str] = []
    risk_level: Optional[str]
    explanation: Optional[str]
    questions: List[str] = []
    recommendations: List[str] = []
    created_at: datetime

    @field_validator('important_clauses', 'risky_clauses', 'questions', 'recommendations', mode='before')
    @classmethod
    def parse_json_lists(cls, v):
        if isinstance(v, str):
            try:
                return json.loads(v)
            except json.JSONDecodeError:
                return []
        if v is None:
            return []
        return v

    class Config:
        from_attributes = True

class ContractResponse(BaseModel):
    id: int
    user_id: int
    file_name: str
    contract_type: Optional[str]
    status: str
    uploaded_at: datetime

    class Config:
        from_attributes = True

class ContractDetailResponse(ContractResponse):
    analysis: Optional[AnalysisResponse]

class DashboardStats(BaseModel):
    total_contracts: int
    completed_analyses: int
    risk_distribution: Dict[str, int]
    recent_analyses: List[Dict[str, Any]]

class AdminStats(BaseModel):
    total_users: int
    total_contracts: int
    total_analyses: int
    risk_distribution: Dict[str, int]
