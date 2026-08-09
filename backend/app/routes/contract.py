import json
from fastapi import APIRouter, Depends, UploadFile, File, Query
from sqlalchemy.orm import Session
from typing import Optional

from app.database.database import get_db
from app.services.contract_service import ContractService
from app.utils.jwt_handler import get_current_user
from app.models.user import User

router = APIRouter(
    prefix="/contracts",
    tags=["Contracts"]
)

@router.post("/upload")
def upload_contract(
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    contract = ContractService.upload_contract(file, current_user.id, db)
    return {
        "success": True,
        "message": "Contract uploaded successfully",
        "contract": {
            "id": contract.id,
            "file_name": contract.original_name,
            "status": contract.status,
            "uploaded_at": str(contract.uploaded_at)
        }
    }

@router.get("")
def get_contracts(
    search: Optional[str] = Query(None),
    status_filter: Optional[str] = Query(None, alias="status"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    contracts = ContractService.get_user_contracts(current_user.id, db, search, status_filter)
    return {
        "success": True,
        "contracts": [
            {
                "id": c.id,
                "file_name": c.original_name,
                "contract_type": c.contract_type,
                "status": c.status,
                "file_size": c.file_size,
                "uploaded_at": str(c.uploaded_at),
                "has_analysis": c.analysis is not None,
                "risk_level": c.analysis.risk_level if c.analysis else None
            }
            for c in contracts
        ]
    }

@router.get("/{contract_id}")
def get_contract(
    contract_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    contract = ContractService.get_contract_by_id(contract_id, current_user.id, db)
    result = {
        "id": contract.id,
        "file_name": contract.original_name,
        "contract_type": contract.contract_type,
        "status": contract.status,
        "file_size": contract.file_size,
        "uploaded_at": str(contract.uploaded_at),
        "analysis": None
    }
    if contract.analysis:
        analysis = contract.analysis
        result["analysis"] = {
            "id": analysis.id,
            "summary": analysis.summary,
            "important_clauses": json.loads(analysis.important_clauses) if isinstance(analysis.important_clauses, str) else (analysis.important_clauses or []),
            "risky_clauses": json.loads(analysis.risky_clauses) if isinstance(analysis.risky_clauses, str) else (analysis.risky_clauses or []),
            "risk_level": analysis.risk_level,
            "explanation": analysis.explanation,
            "questions": json.loads(analysis.questions) if isinstance(analysis.questions, str) else (analysis.questions or []),
            "recommendations": json.loads(analysis.recommendations) if isinstance(analysis.recommendations, str) else (analysis.recommendations or []),
            "created_at": str(analysis.created_at)
        }
    return {"success": True, "contract": result}

@router.delete("/{contract_id}")
def delete_contract(
    contract_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return ContractService.delete_contract(contract_id, current_user.id, db)
