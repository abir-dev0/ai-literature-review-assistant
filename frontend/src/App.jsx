import React, { useState } from 'react';
import FileUpload from './components/FileUpload';
import AnalysisDashboard from './components/AnalysisDashboard';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import HowItWorksSection from './components/HowItWorksSection';
import Footer from './components/Footer';

function App() {
  const [isAppStarted, setIsAppStarted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisData, setAnalysisData] = useState(null);
  const [error, setError] = useState(null);

  const handleFileUpload = async (files) => {
    setIsLoading(true);
    setError(null);
    setAnalysisData(null);

    const formData = new FormData();
    files.forEach(file => {
      formData.append('files', file);
    });

    try {
      const response = await fetch('http://localhost:8000/api/analyze-paper', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Failed to analyze paper');
      }

      const data = await response.json();
      setAnalysisData(data);
    } catch (err) {
      setError(err.message);
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoHome = () => {
    setIsAppStarted(false);
    setAnalysisData(null);
    setError(null);
  };

  return (
    <div className="app-container">
      <Navbar onLinkClick={handleGoHome} />

      {!isAppStarted ? (
        <div className="fade-in">
          <HeroSection onGetStarted={() => setIsAppStarted(true)} />
          <HowItWorksSection />
          <AboutSection />
        </div>
      ) : (
        <main className="main-content fade-in">
          {!analysisData && !error && (
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Analyze Research</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
                Upload multiple PDF papers to perform cross-analysis and find research gaps.
              </p>
            </div>
          )}

          {!analysisData && (
            <FileUpload onFileUpload={handleFileUpload} isLoading={isLoading} />
          )}
          
          {error && (
            <div className="glass-panel" style={{ maxWidth: '600px', margin: '2rem auto', borderColor: 'var(--danger)', background: 'rgba(239, 68, 68, 0.05)' }}>
              <h3 style={{ color: 'var(--danger)', marginBottom: '1rem' }}>Analysis Error</h3>
              <p>{error}</p>
              <button className="btn" style={{ marginTop: '1.5rem' }} onClick={() => setError(null)}>Try Again</button>
            </div>
          )}

          {analysisData && (
            <div className="fade-in">
              <AnalysisDashboard data={analysisData} />
              <div style={{ textAlign: 'center', marginTop: '3rem', marginBottom: '4rem' }}>
                <button 
                  className="btn" 
                  style={{ background: 'transparent', border: '1px solid var(--surface-border)', color: 'var(--text-dim)' }} 
                  onClick={() => setAnalysisData(null)}
                >
                  Analyze New Collection
                </button>
              </div>
            </div>
          )}
        </main>
      )}
      
      <Footer />
    </div>
  );
}

export default App;
