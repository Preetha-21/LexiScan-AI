from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database.database import get_db
from app.models.user import User
from app.models.contract import Contract
from app.models.analysis import ContractAnalysis
from app.utils.jwt_handler import get_current_user, get_admin_user

router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"]
)

@router.get("/stats")
def get_user_stats(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    total_contracts = db.query(func.count(Contract.id)).filter(
        Contract.user_id == current_user.id
    ).scalar()
    
    completed = db.query(func.count(Contract.id)).filter(
        Contract.user_id == current_user.id,
        Contract.status == "completed"
    ).scalar()
    
    # Risk distribution
    risk_counts = db.query(
        ContractAnalysis.risk_level,
        func.count(ContractAnalysis.id)
    ).join(Contract).filter(
        Contract.user_id == current_user.id
    ).group_by(ContractAnalysis.risk_level).all()
    
    risk_distribution = {"low": 0, "medium": 0, "high": 0}
    for level, count in risk_counts:
        if level in risk_distribution:
            risk_distribution[level] = count
    
    # Contract type distribution
    type_counts = db.query(
        Contract.contract_type,
        func.count(Contract.id)
    ).filter(
        Contract.user_id == current_user.id,
        Contract.contract_type.isnot(None)
    ).group_by(Contract.contract_type).all()
    
    contract_types = {t: c for t, c in type_counts if t}
    
    # Recent analyses
    recent = db.query(Contract).filter(
        Contract.user_id == current_user.id
    ).order_by(Contract.uploaded_at.desc()).limit(5).all()
    
    recent_list = []
    for c in recent:
        recent_list.append({
            "id": c.id,
            "file_name": c.original_name,
            "contract_type": c.contract_type,
            "status": c.status,
            "uploaded_at": str(c.uploaded_at),
            "risk_level": c.analysis.risk_level if c.analysis else None
        })
    
    return {
        "success": True,
        "stats": {
            "total_contracts": total_contracts,
            "completed_analyses": completed,
            "risk_distribution": risk_distribution,
            "contract_types": contract_types,
            "recent_contracts": recent_list
        }
    }

@router.get("/admin/stats")
def get_admin_stats(
    admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    total_users = db.query(func.count(User.id)).scalar()
    total_contracts = db.query(func.count(Contract.id)).scalar()
    total_analyses = db.query(func.count(ContractAnalysis.id)).scalar()
    
    risk_counts = db.query(
        ContractAnalysis.risk_level,
        func.count(ContractAnalysis.id)
    ).group_by(ContractAnalysis.risk_level).all()
    
    risk_distribution = {"low": 0, "medium": 0, "high": 0}
    for level, count in risk_counts:
        if level in risk_distribution:
            risk_distribution[level] = count
    
    return {
        "success": True,
        "stats": {
            "total_users": total_users,
            "total_contracts": total_contracts,
            "total_analyses": total_analyses,
            "risk_distribution": risk_distribution
        }
    }

@router.get("/admin/users")
def get_all_users(
    admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    users = db.query(User).order_by(User.created_at.desc()).all()
    return {
        "success": True,
        "users": [
            {
                "id": u.id,
                "full_name": u.full_name,
                "email": u.email,
                "role": u.role,
                "created_at": str(u.created_at),
                "contract_count": len(u.contracts)
            }
            for u in users
        ]
    }

@router.get("/admin/contracts")
def get_all_contracts_admin(
    admin: User = Depends(get_admin_user),
    db: Session = Depends(get_db)
):
    contracts = db.query(Contract).order_by(Contract.uploaded_at.desc()).all()
    return {
        "success": True,
        "contracts": [
            {
                "id": c.id,
                "file_name": c.original_name,
                "contract_type": c.contract_type,
                "status": c.status,
                "uploaded_at": str(c.uploaded_at),
                "user_name": c.user.full_name,
                "user_email": c.user.email,
                "risk_level": c.analysis.risk_level if c.analysis else None
            }
            for c in contracts
        ]
    }
