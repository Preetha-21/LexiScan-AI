import os
import uuid
from fastapi import UploadFile, HTTPException, status
from sqlalchemy.orm import Session
from app.models.contract import Contract
from app.config import settings

class ContractService:
    @staticmethod
    def upload_contract(file: UploadFile, user_id: int, db: Session) -> Contract:
        # Validate PDF
        is_pdf = (
            file.content_type == "application/pdf"
            or (file.filename or '').lower().endswith('.pdf')
        )
        if not is_pdf:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Only PDF files are supported"
            )

        original_name = file.filename or "document.pdf"
        ext = original_name.split('.')[-1] if '.' in original_name else 'pdf'
        unique_filename = f"{uuid.uuid4()}.{ext}"
        file_path = os.path.join(settings.UPLOAD_DIR, unique_filename)

        # Read file content
        file_content = file.file.read()
        file_size_mb = f"{len(file_content) / (1024 * 1024):.2f} MB"

        # Validate size (10 MB)
        if len(file_content) > 10 * 1024 * 1024:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="File size exceeds 10 MB limit"
            )

        try:
            with open(file_path, "wb") as f:
                f.write(file_content)
        except Exception as e:
            raise HTTPException(status_code=500, detail=f"Failed to save file: {str(e)}")

        contract = Contract(
            user_id=user_id,
            file_name=unique_filename,      # UUID-based stored name
            original_name=original_name,   # User's original filename
            file_path=file_path,
            file_size=file_size_mb,
            status="uploaded"
        )
        db.add(contract)
        db.commit()
        db.refresh(contract)

        return contract

    @staticmethod
    def get_user_contracts(user_id: int, db: Session, search: str = None, status_filter: str = None) -> list[Contract]:
        query = db.query(Contract).filter(Contract.user_id == user_id)

        if search:
            query = query.filter(Contract.original_name.ilike(f"%{search}%"))
        if status_filter:
            query = query.filter(Contract.status == status_filter)

        return query.order_by(Contract.uploaded_at.desc()).all()

    @staticmethod
    def get_contract_by_id(contract_id: int, user_id: int, db: Session) -> Contract:
        contract = db.query(Contract).filter(Contract.id == contract_id).first()
        if not contract:
            raise HTTPException(status_code=404, detail="Contract not found")
        if contract.user_id != user_id:
            raise HTTPException(status_code=403, detail="Not authorized to access this contract")
        return contract

    @staticmethod
    def delete_contract(contract_id: int, user_id: int, db: Session) -> dict:
        contract = ContractService.get_contract_by_id(contract_id, user_id, db)

        try:
            if contract.file_path and os.path.exists(contract.file_path):
                os.remove(contract.file_path)
        except Exception:
            pass  # ignore file deletion errors

        db.delete(contract)
        db.commit()
        return {"success": True, "message": "Contract deleted successfully"}

    @staticmethod
    def get_all_contracts(db: Session) -> list[Contract]:
        return db.query(Contract).order_by(Contract.uploaded_at.desc()).all()
