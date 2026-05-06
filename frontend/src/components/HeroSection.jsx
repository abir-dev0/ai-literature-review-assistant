import React from 'react';

const HeroSection = ({ onGetStarted }) => {
  return (
    <section className="hero-section">
      <div className="hero-content fade-in-up">
        <div className="hero-badge">✨ Next-Gen Research Assistant</div>
        <h1 className="hero-title">Synthesize Literature in <span className="highlight-gradient">Seconds.</span></h1>
        <p className="hero-subtitle">
          Upload multiple research papers to instantly extract key contributions, compare methodologies, and discover hidden, field-level research gaps.
        </p>
        <button className="btn btn-large hero-cta" onClick={onGetStarted}>
          Analyze Papers Now
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>

      <div className="hero-visual float-anim">
        <div className="abstract-dashboard">
          <div className="mock-topbar">
            <div className="dot red"></div>
            <div className="dot yellow"></div>
            <div className="dot green"></div>
          </div>
          <div className="mock-body">
            <div className="mock-title"></div>
            <div className="mock-line" style={{ width: '80%' }}></div>
            <div className="mock-line" style={{ width: '60%' }}></div>

            <div className="mock-grid">
              <div className="mock-card pulse-glow">
                <div className="mock-badge"></div>
                <div className="mock-line sm"></div>
                <div className="mock-line sm" style={{ width: '50%' }}></div>
              </div>
              <div className="mock-card">
                <div className="mock-badge"></div>
                <div className="mock-line sm"></div>
                <div className="mock-line sm" style={{ width: '70%' }}></div>
              </div>
            </div>

            <div className="mock-chart">
              <div className="bar b1"></div>
              <div className="bar b2"></div>
              <div className="bar b3"></div>
            </div>
          </div>
          <div className="glow-orb orb-primary"></div>
          <div className="glow-orb orb-secondary"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
