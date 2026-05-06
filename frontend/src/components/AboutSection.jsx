import React from 'react';

const AboutSection = () => {
  return (
    <section id="about" className="info-section">
      <div className="section-header">
        <h2>Why ScholarMind <span className="highlight">AI</span>?</h2>
        <p>Built for researchers, academics, and students to accelerate literature reviews.</p>
      </div>
      <div className="features-grid">
        <div className="feature-card glass-panel">
          <div className="feature-icon">⚡</div>
          <h3>Lightning Fast</h3>
          <p>Process dozens of dense research papers in parallel using advanced AI, saving you weeks of manual reading.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon">🔍</div>
          <h3>Deep Extraction</h3>
          <p>We don't just summarize. We strictly extract key contributions, limitations, and methodological details from every single paper.</p>
        </div>
        <div className="feature-card glass-panel">
          <div className="feature-icon">🌐</div>
          <h3>Cross-Paper Synthesis</h3>
          <p>Our two-step pipeline merges knowledge across your entire corpus to identify real, field-level research gaps and future directions.</p>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
