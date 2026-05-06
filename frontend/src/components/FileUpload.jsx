import React, { useState } from 'react';

const FileUpload = ({ onFileUpload, isLoading }) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const files = Array.from(e.dataTransfer.files).filter(f => f.type === 'application/pdf');
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      const files = Array.from(e.target.files).filter(f => f.type === 'application/pdf');
      setSelectedFiles(prev => [...prev, ...files]);
    }
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (selectedFiles.length > 0) {
      onFileUpload(selectedFiles);
    }
  };

  if (isLoading) {
    return (
      <div className="glass-panel loader-container fade-in-up">
        <div className="spinner"></div>
        <h3 className="loader-text" style={{ fontSize: '1.5rem', marginTop: '1rem' }}>Analyzing Scientific Corpus...</h3>
        <p className="upload-subtext" style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
          Our AI agents are currently extracting data, identifying contributions, and synthesizing field-level gaps.
        </p>
      </div>
    );
  }

  return (
    <div className="upload-wrapper fade-in-up">
      <div
        className={`upload-area glass-panel ${dragActive ? 'drag-active' : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-upload').click()}
      >
        <input
          id="file-upload"
          type="file"
          accept="application/pdf"
          multiple
          onChange={handleChange}
          style={{ display: 'none' }}
        />
        <div className="upload-icon-circle" style={{
          width: '80px',
          height: '80px',
          background: 'rgba(99, 102, 241, 0.1)',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 1.5rem auto',
          border: '1px solid var(--primary-glow)'
        }}>
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
            <polyline points="17 8 12 3 7 8"></polyline>
            <line x1="12" y1="3" x2="12" y2="15"></line>
          </svg>
        </div>
        <h3 className="upload-text" style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Drop your research papers here</h3>
        <p className="upload-subtext" style={{ color: 'var(--text-muted)' }}>
          or click to browse. You can upload multiple PDF files for a comprehensive cross-analysis.
        </p>
      </div>

      {selectedFiles.length > 0 && (
        <div className="file-list-container glass-panel fade-in-up" style={{ marginTop: '1.5rem', border: '1px solid var(--primary-glow)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h4 style={{ fontSize: '1.2rem', color: 'var(--text-main)' }}>Selected Papers ({selectedFiles.length})</h4>
            <button
              onClick={(e) => { e.stopPropagation(); setSelectedFiles([]); }}
              style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.9rem', fontWeight: '600' }}
            >
              Clear All
            </button>
          </div>

          <div className="file-list" style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {selectedFiles.map((file, index) => (
              <div key={index} className="file-item" style={{
                background: 'rgba(255, 255, 255, 0.03)',
                padding: '0.8rem 1rem',
                borderRadius: '8px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                border: '1px solid var(--surface-border)'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--primary-color)" strokeWidth="2">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                    <polyline points="14 2 14 8 20 8"></polyline>
                  </svg>
                  <span style={{ fontSize: '0.95rem', maxWidth: '400px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {file.name}
                  </span>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(index); }}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </button>
              </div>
            ))}
          </div>

          <button
            className="btn btn-large"
            style={{ width: '100%', marginTop: '1.5rem' }}
            onClick={(e) => { e.stopPropagation(); handleSubmit(); }}
            disabled={isLoading}
          >
            {isLoading ? 'Processing...' : `Analyze ${selectedFiles.length} Papers Now`}
          </button>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
