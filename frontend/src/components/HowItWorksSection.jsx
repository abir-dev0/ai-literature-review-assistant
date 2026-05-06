import React from 'react';

const HowItWorksSection = () => {
  return (
    <section id="how-it-works" className="info-section">
      <div className="section-header">
        <h2>How It <span className="highlight">Works</span></h2>
        <p>A simple 3-step pipeline to synthesize your research.</p>
      </div>

      <div className="timeline">
        <div className="timeline-step">
          <div className="step-number">1</div>
          <div className="step-content glass-panel">
            <h3>Ingest Multiple Papers</h3>
            <p>Drag and drop your collection of PDF research papers. LitSense parses the complex academic text instantly.</p>
          </div>
        </div>

        <div className="timeline-step">
          <div className="step-number">2</div>
          <div className="step-content glass-panel">
            <h3>Extract Structured Info</h3>
            <p>Our agents read each paper individually in parallel, pulling out strict, UI-ready data points like contributions and limitations.</p>
          </div>
        </div>

        <div className="timeline-step">
          <div className="step-number">3</div>
          <div className="step-content glass-panel">
            <h3>Generate Global Insights</h3>
            <p>The system compares all findings to generate overarching insights, showing you exactly what the field knows and what is missing.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
