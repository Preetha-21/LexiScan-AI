import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';
import { 
  HiDocumentText, HiCheckCircle, HiExclamationTriangle, 
  HiQuestionMarkCircle, HiLightBulb, HiArrowLeft 
} from 'react-icons/hi2';

const AnalysisPage = () => {
  const { contractId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      try {
        const response = await api.get(`/contracts/${contractId}`);
        setData(response.data.contract || response.data);
      } catch (error) {
        console.error('Failed to load analysis', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAnalysis();
  }, [contractId]);

  if (loading) {
    return (
      <div className="flex flex-col justify-center items-center h-[70vh] gap-4">
        <div className="w-12 h-12 border-4 border-slate-700 border-t-primary-500 rounded-full animate-spin"></div>
        <p className="text-slate-400">Loading analysis results...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <HiDocumentText className="w-16 h-16 text-slate-600 mb-4" />
        <h2 className="text-2xl font-bold mb-2">Analysis Not Found</h2>
        <p className="text-slate-400 mb-6">We couldn't find the analysis for this contract.</p>
        <Link to="/contracts" className="btn-glow">Back to Contracts</Link>
      </div>
    );
  }

  const contract = data;
  const analysis = contract.analysis;

  if (!analysis) {
     return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <div className="glass-card p-12 max-w-lg">
          <HiExclamationTriangle className="w-16 h-16 text-amber-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Analysis Not Available Yet</h2>
          <p className="text-slate-400 mb-8">This contract hasn't been analyzed or the analysis failed.</p>
          <button 
            onClick={() => api.post(`/ai/analyze/${contract.id}`).then(() => window.location.reload())}
            className="btn-glow"
          >
            Run Analysis Now
          </button>
        </div>
      </div>
    );
  }

  const importantClauses = Array.isArray(analysis.important_clauses) 
    ? analysis.important_clauses 
    : (typeof analysis.important_clauses === 'string' ? JSON.parse(analysis.important_clauses || '[]') : []);

  const riskyClauses = Array.isArray(analysis.risky_clauses) 
    ? analysis.risky_clauses 
    : (typeof analysis.risky_clauses === 'string' ? JSON.parse(analysis.risky_clauses || '[]') : []);

  const questions = Array.isArray(analysis.questions) 
    ? analysis.questions 
    : (typeof analysis.questions === 'string' ? JSON.parse(analysis.questions || '[]') : []);

  const recommendations = Array.isArray(analysis.recommendations) 
    ? analysis.recommendations 
    : (typeof analysis.recommendations === 'string' ? JSON.parse(analysis.recommendations || '[]') : []);

  const riskLevel = (analysis.risk_level || contract.risk_level || 'medium').toLowerCase();

  const getRiskColor = (level) => {
    switch (level) {
      case 'low': return 'text-primary-400 border-primary-500 bg-primary-500/10 shadow-[0_0_30px_rgba(16,185,129,0.2)]';
      case 'medium': return 'text-amber-400 border-amber-500 bg-amber-500/10 shadow-[0_0_30px_rgba(245,158,11,0.2)]';
      case 'high': return 'text-rose-400 border-rose-500 bg-rose-500/10 shadow-[0_0_30px_rgba(244,63,94,0.2)]';
      default: return 'text-slate-400 border-slate-500 bg-slate-500/10';
    }
  };

  return (
    <div className="space-y-8 pb-12 max-w-6xl mx-auto animate-fade-in px-4 sm:px-6 lg:px-8 mt-6">
      <Link to="/contracts" className="inline-flex items-center text-slate-400 hover:text-primary-400 transition-colors">
        <HiArrowLeft className="w-4 h-4 mr-2" /> Back to Contracts
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <HiDocumentText className="text-primary-500" /> 
            {contract.file_name}
          </h1>
          <div className="flex gap-3">
            <span className="px-3 py-1 bg-slate-800 text-slate-300 rounded-md text-sm border border-slate-700">
              {contract.contract_type || 'General Contract'}
            </span>
            <span className="px-3 py-1 bg-slate-800 text-slate-400 rounded-md text-sm">
              {new Date(contract.uploaded_at || contract.created_at || Date.now()).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 glass-card p-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <HiDocumentText className="text-primary-400" /> Summary
          </h2>
          <p className="text-slate-300 leading-relaxed text-lg">
            {analysis.summary || 'No summary available.'}
          </p>
        </div>

        <div className={`glass-card p-8 flex flex-col items-center justify-center border-2 ${getRiskColor(riskLevel)}`}>
          <h2 className="text-lg font-semibold text-slate-300 mb-4">Overall Risk Level</h2>
          <div className="relative">
            <div className={`w-32 h-32 rounded-full border-4 flex items-center justify-center ${getRiskColor(riskLevel)}`}>
              <span className="text-2xl font-bold uppercase">{riskLevel}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8 border-t-4 border-t-primary-500">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <HiCheckCircle className="text-primary-400" /> Important Clauses
          </h2>
          <div className="space-y-4">
            {importantClauses.length > 0 ? (
              importantClauses.map((clause, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-slate-300">{clause}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500">None identified.</p>
            )}
          </div>
        </div>

        <div className="glass-card p-8 border-t-4 border-t-rose-500">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <HiExclamationTriangle className="text-rose-400" /> Risky Clauses
          </h2>
          <div className="space-y-4">
            {riskyClauses.length > 0 ? (
              riskyClauses.map((clause, idx) => (
                <div key={idx} className="flex gap-4 p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
                    {idx + 1}
                  </div>
                  <p className="text-rose-200">{clause}</p>
                </div>
              ))
            ) : (
              <p className="text-slate-500">No high-risk clauses identified.</p>
            )}
          </div>
        </div>
      </div>

      <div className="glass-card p-8">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <HiDocumentText className="text-blue-400" /> Plain English Explanation
        </h2>
        <div className="p-6 bg-slate-900/50 rounded-xl border border-slate-800 text-slate-300 leading-relaxed font-medium">
          {analysis.explanation || 'Not available.'}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-card p-8 border-t-4 border-t-purple-500">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <HiQuestionMarkCircle className="text-purple-400" /> Questions Before Signing
          </h2>
          <ul className="space-y-3">
            {questions.length > 0 ? (
              questions.map((q, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <HiQuestionMarkCircle className="w-6 h-6 text-purple-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300">{q}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-500">None.</li>
            )}
          </ul>
        </div>

        <div className="glass-card p-8 border-t-4 border-t-amber-400">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <HiLightBulb className="text-amber-400" /> AI Recommendations
          </h2>
          <ul className="space-y-3">
            {recommendations.length > 0 ? (
              recommendations.map((rec, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <HiLightBulb className="w-6 h-6 text-amber-400 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-300">{rec}</span>
                </li>
              ))
            ) : (
              <li className="text-slate-500">None.</li>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPage;
