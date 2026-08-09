import json
from fastapi import HTTPException
from sqlalchemy.orm import Session
from app.models.contract import Contract
from app.models.analysis import ContractAnalysis
from app.utils.pdf_reader import extract_text_from_pdf
from app.ai.gemini import analyze_contract_text
from app.services.contract_service import ContractService

class AIService:
    @staticmethod
    def analyze_contract(contract_id: int, user_id: int, db: Session) -> ContractAnalysis:
        contract = ContractService.get_contract_by_id(contract_id, user_id, db)
        
        if contract.analysis:
            return contract.analysis
            
        contract.status = 'analyzing'
        db.commit()
        
        try:
            text = extract_text_from_pdf(contract.file_path)
            analysis_data = analyze_contract_text(text)
            
            analysis = ContractAnalysis(
                contract_id=contract.id,
                summary=analysis_data.get('summary'),
                important_clauses=json.dumps(analysis_data.get('important_clauses', [])),
                risky_clauses=json.dumps(analysis_data.get('risky_clauses', [])),
                risk_level=analysis_data.get('risk_level', 'medium'),
                explanation=analysis_data.get('explanation'),
                questions=json.dumps(analysis_data.get('questions', [])),
                recommendations=json.dumps(analysis_data.get('recommendations', []))
            )
            
            db.add(analysis)
            
            contract.status = 'completed'
            contract.contract_type = analysis_data.get('contract_type')
            
            db.commit()
            db.refresh(analysis)
            return analysis
            
        except Exception as e:
            contract.status = 'failed'
            db.commit()
            raise HTTPException(status_code=500, detail=f"Analysis failed: {str(e)}")

    @staticmethod
    def get_analysis(contract_id: int, user_id: int, db: Session) -> ContractAnalysis:
        contract = ContractService.get_contract_by_id(contract_id, user_id, db)
        if not contract.analysis:
            raise HTTPException(status_code=404, detail="Analysis not found for this contract")
        return contract.analysis
