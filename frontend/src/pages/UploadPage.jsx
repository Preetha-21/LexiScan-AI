import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import toast from 'react-hot-toast';

const UploadPage = () => {
  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadedContractId, setUploadedContractId] = useState(null);
  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const validateFile = (f) => {
    if (!f) return false;
    const isPDF = f.type === 'application/pdf' || f.name.toLowerCase().endsWith('.pdf');
    if (!isPDF) { toast.error('Only PDF files are accepted'); return false; }
    if (f.size > 10 * 1024 * 1024) { toast.error('File too large (max 10 MB)'); return false; }
    return true;
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const dropped = e.dataTransfer.files[0];
    if (validateFile(dropped)) { setFile(dropped); setUploadedContractId(null); }
  };

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (validateFile(selected)) { setFile(selected); setUploadedContractId(null); }
    // Reset input so re-selecting the same file works
    e.target.value = '';
  };

  const handleUpload = async () => {
    if (!file) return;
    const formData = new FormData();
    formData.append('file', file);
    setIsUploading(true);
    setUploadProgress(0);
    try {
      const res = await api.post('/contracts/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
        onUploadProgress: (e) => {
          const pct = Math.round((e.loaded * 100) / (e.total || 1));
          setUploadProgress(pct);
        },
      });
      const contractId = res.data?.contract?.id || res.data?.id;
      setUploadedContractId(contractId);
      toast.success('File uploaded! Starting analysis…');
      // Auto-trigger analysis right after upload
      setIsUploading(false);
      await handleAnalyze(contractId);
    } catch (err) {
      const detail = err.response?.data?.detail || err.message || 'Failed to upload contract';
      toast.error(detail);
      setIsUploading(false);
    }
  };

  const handleAnalyze = async (contractId) => {
    const id = contractId || uploadedContractId;
    if (!id) return;
    setIsAnalyzing(true);
    try {
      await api.post(`/ai/analyze/${id}`);
      toast.success('Analysis complete!');
      navigate(`/analysis/${id}`);
    } catch (err) {
      const detail = err.response?.data?.detail || 'Analysis failed';
      toast.error(detail);
      setIsAnalyzing(false);
    }
  };

  const card = {
    background: 'rgba(30,41,59,0.7)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(148,163,184,0.1)',
    borderRadius: 20,
    padding: '40px',
  };

  if (isAnalyzing) {
    return (
      <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 0' }}>
        <div style={{ ...card, textAlign: 'center', padding: '80px 40px' }}>
          {/* Animated ring */}
          <div style={{ position: 'relative', width: 120, height: 120, margin: '0 auto 32px' }}>
            <div style={{
              position: 'absolute', inset: 0, border: '4px solid rgba(99,102,241,0.2)',
              borderRadius: '50%',
            }} />
            <div style={{
              position: 'absolute', inset: 0, border: '4px solid transparent',
              borderTopColor: '#6366f1', borderRadius: '50%',
              animation: 'spin 1s linear infinite',
            }} />
            <div style={{
              position: 'absolute', inset: '50%', transform: 'translate(-50%,-50%)',
              fontSize: 36,
            }}>🤖</div>
          </div>
          <h2 style={{
            fontSize: 26, fontWeight: 800, marginBottom: 12,
            background: 'linear-gradient(135deg,#818cf8,#c084fc)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>AI is analyzing your contract…</h2>
          <p style={{ color: '#64748b', fontSize: 16, lineHeight: 1.6, maxWidth: 480, margin: '0 auto' }}>
            Our Gemini AI is reading every clause, extracting key terms, and identifying potential risks.
            This usually takes 10–30 seconds.
          </p>
          <div style={{
            marginTop: 32, display: 'flex', justifyContent: 'center', gap: 8,
          }}>
            {['Extracting text…','Analyzing clauses…','Generating report…'].map((s, i) => (
              <span key={i} style={{
                padding: '6px 14px', borderRadius: 999,
                background: 'rgba(99,102,241,0.12)',
                border: '1px solid rgba(99,102,241,0.25)',
                color: '#818cf8', fontSize: 12, fontWeight: 500,
              }}>{s}</span>
            ))}
          </div>
        </div>
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '32px 0' }}>
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 32, fontWeight: 800, marginBottom: 8, color: '#f1f5f9' }}>
          Upload Contract
        </h1>
        <p style={{ color: '#64748b', fontSize: 16 }}>
          Upload a PDF contract and our AI will analyze it for risks and key clauses.
        </p>
      </div>

      <div style={card}>
        {/* Drop zone */}
        <div
          onClick={() => !file && fileInputRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          style={{
            border: `2px dashed ${isDragging ? '#6366f1' : file ? '#4f46e5' : 'rgba(99,102,241,0.3)'}`,
            borderRadius: 16,
            padding: '60px 24px',
            textAlign: 'center',
            cursor: file ? 'default' : 'pointer',
            background: isDragging ? 'rgba(99,102,241,0.08)' : file ? 'rgba(79,70,229,0.06)' : 'rgba(15,23,42,0.3)',
            transition: 'all 0.2s',
          }}>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept=".pdf,application/pdf"
            style={{ display: 'none' }}
          />

          {!file ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 80, height: 80, borderRadius: '50%',
                background: 'rgba(99,102,241,0.12)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, marginBottom: 8,
              }}>📄</div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>
                Drop your PDF here
              </h3>
              <p style={{ color: '#64748b', fontSize: 15, marginBottom: 8 }}>
                or click to browse from your computer
              </p>
              <p style={{ color: '#475569', fontSize: 13 }}>PDF files only · Maximum 10 MB</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 64, height: 64, borderRadius: 14,
                background: 'rgba(99,102,241,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 30,
              }}>📋</div>
              <p style={{ fontWeight: 700, fontSize: 18, color: '#f1f5f9', maxWidth: '100%', wordBreak: 'break-all' }}>
                {file.name}
              </p>
              <p style={{ color: '#64748b', fontSize: 14 }}>
                {(file.size / (1024 * 1024)).toFixed(2)} MB
              </p>

              {/* Progress bar (while uploading) */}
              {isUploading && (
                <div style={{ width: '100%', maxWidth: 360, marginTop: 8 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13, color: '#94a3b8' }}>
                    <span>Uploading…</span><span>{uploadProgress}%</span>
                  </div>
                  <div style={{ height: 8, background: 'rgba(30,41,59,0.8)', borderRadius: 4, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', borderRadius: 4,
                      background: 'linear-gradient(90deg,#6366f1,#8b5cf6)',
                      width: `${uploadProgress}%`, transition: 'width 0.3s',
                    }} />
                  </div>
                </div>
              )}

              {/* Buttons (when not uploading) */}
              {!isUploading && !uploadedContractId && (
                <div style={{ display: 'flex', gap: 12, marginTop: 4 }}>
                  <button onClick={(e) => { e.stopPropagation(); setFile(null); }}
                    style={{
                      padding: '10px 22px', borderRadius: 10,
                      background: 'rgba(51,65,85,0.7)',
                      border: '1px solid rgba(148,163,184,0.15)',
                      color: '#94a3b8', fontWeight: 600, cursor: 'pointer', fontSize: 14,
                    }}>
                    Remove
                  </button>
                  <button onClick={(e) => { e.stopPropagation(); handleUpload(); }}
                    style={{
                      padding: '10px 28px', borderRadius: 10,
                      background: 'linear-gradient(135deg,#6366f1,#8b5cf6)',
                      border: 'none', color: '#fff', fontWeight: 700,
                      cursor: 'pointer', fontSize: 14,
                      boxShadow: '0 4px 15px rgba(99,102,241,0.4)',
                    }}>
                    🚀 Upload & Analyze
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Info boxes */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginTop: 28 }}>
          {[
            { icon: '🔒', title: 'Secure Upload', desc: 'Files are stored safely and deleted after analysis' },
            { icon: '⚡', title: 'Fast Analysis', desc: 'Results in under 30 seconds with Gemini AI' },
          ].map((item, i) => (
            <div key={i} style={{
              padding: '16px 20px', borderRadius: 12,
              background: 'rgba(15,23,42,0.4)',
              border: '1px solid rgba(148,163,184,0.08)',
            }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
              <div style={{ fontWeight: 600, color: '#e2e8f0', marginBottom: 4, fontSize: 14 }}>{item.title}</div>
              <div style={{ color: '#64748b', fontSize: 13 }}>{item.desc}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
};

export default UploadPage;
