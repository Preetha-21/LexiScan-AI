from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.services.ai_service import AIService
from app.utils.jwt_handler import get_current_user
from app.models.user import User

router = APIRouter(
    prefix="/ai",
    tags=["AI Analysis"]
)

@router.post("/analyze/{contract_id}")
def analyze_contract(
    contract_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    analysis = AIService.analyze_contract(contract_id, current_user.id, db)
    import json
    return {
        "success": True,
        "message": "Analysis completed successfully",
        "analysis": {
            "id": analysis.id,
            "contract_id": analysis.contract_id,
            "summary": analysis.summary,
            "important_clauses": json.loads(analysis.important_clauses) if analysis.important_clauses else [],
            "risky_clauses": json.loads(analysis.risky_clauses) if analysis.risky_clauses else [],
            "risk_level": analysis.risk_level,
            "explanation": analysis.explanation,
            "questions": json.loads(analysis.questions) if analysis.questions else [],
            "recommendations": json.loads(analysis.recommendations) if analysis.recommendations else [],
            "created_at": str(analysis.created_at)
        }
    }

@router.get("/analysis/{contract_id}")
def get_analysis(
    contract_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    analysis = AIService.get_analysis(contract_id, current_user.id, db)
    import json
    return {
        "success": True,
        "analysis": {
            "id": analysis.id,
            "contract_id": analysis.contract_id,
            "summary": analysis.summary,
            "important_clauses": json.loads(analysis.important_clauses) if analysis.important_clauses else [],
            "risky_clauses": json.loads(analysis.risky_clauses) if analysis.risky_clauses else [],
            "risk_level": analysis.risk_level,
            "explanation": analysis.explanation,
            "questions": json.loads(analysis.questions) if analysis.questions else [],
            "recommendations": json.loads(analysis.recommendations) if analysis.recommendations else [],
            "created_at": str(analysis.created_at)
        }
    }
