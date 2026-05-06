import React, { useState } from 'react';

const AnalysisDashboard = ({ data }) => {
  const [activeTab, setActiveTab] = useState('global');
  const [expandedPaper, setExpandedPaper] = useState(0);

  if (!data || !data.global_insights) return null;

  const { global_insights, individual_papers } = data;

  const getBadgeClass = (value) => {
    switch (value) {
      case 'High':
      case 'Strong':
        return 'badge-high';
      case 'Medium':
      case 'Mixed':
        return 'badge-medium';
      case 'Low':
      case 'Weak':
        return 'badge-low';
      default:
        return 'badge-default';
    }
  };

  return (
    <div className="analysis-container fade-in-up">
      {/* TABS NAVIGATION */}
      <div className="tabs-container glass-panel" style={{
        display: 'flex',
        padding: '0.5rem',
        marginBottom: '2rem',
        gap: '0.5rem',
        borderRadius: '14px'
      }}>
        <button
          className={`tab-btn ${activeTab === 'global' ? 'active' : ''}`}
          onClick={() => setActiveTab('global')}
          style={{
            flex: 1,
            padding: '1rem',
            border: 'none',
            borderRadius: '10px',
            background: activeTab === 'global' ? 'var(--primary-color)' : 'transparent',
            color: activeTab === 'global' ? 'white' : 'var(--text-muted)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="2" y1="12" x2="22" y2="12"></line>
            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
          </svg>
          Global Cross-Analysis
        </button>
        <button
          className={`tab-btn ${activeTab === 'papers' ? 'active' : ''}`}
          onClick={() => setActiveTab('papers')}
          style={{
            flex: 1,
            padding: '1rem',
            border: 'none',
            borderRadius: '10px',
            background: activeTab === 'papers' ? 'var(--primary-color)' : 'transparent',
            color: activeTab === 'papers' ? 'white' : 'var(--text-muted)',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px'
          }}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
          </svg>
          Individual Papers ({individual_papers.length})
        </button>
      </div>

      {activeTab === 'global' ? (
        <div className="tab-content fade-in-up">
          <div className="section-header-small" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Field-Level Synthesis</h2>
            <p style={{ color: 'var(--text-muted)' }}>Aggregated insights across all analyzed documents.</p>
          </div>

          <div className="dashboard-grid">
            {/* Knowledge Items */}
            <div className="glass-panel" style={{ gridColumn: '1 / -1' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--accent-color)' }}>
                Knowledge Landscape
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '1.5rem' }}>
                {global_insights.what_the_field_knows?.map((item, i) => (
                  <div key={i} className="item-card" style={{ height: '100%' }}>
                    <span className={`badge ${getBadgeClass(item.consensus_level)}`}>{item.consensus_level} Consensus</span>
                    <h4 style={{ color: 'var(--text-main)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>{item.concept}</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: '1.6' }}>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Gaps */}
            <div className="glass-panel" style={{ borderLeft: '4px solid var(--secondary-color)' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--secondary-color)' }}>
                Critical Research Gaps
              </h3>
              {global_insights.what_is_missing?.map((item, i) => (
                <div key={i} className="item-card" style={{ borderColor: 'rgba(236, 72, 153, 0.2)' }}>
                  <h4 style={{ color: 'var(--secondary-color)', marginBottom: '0.5rem' }}>{item.gap_title}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.why_it_matters}</p>
                </div>
              ))}
            </div>

            {/* Future Directions */}
            <div className="glass-panel" style={{ borderLeft: '4px solid var(--success)' }}>
              <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--success)' }}>
                Future Research Directions
              </h3>
              {global_insights.future_research_focus?.map((item, i) => (
                <div key={i} className="item-card" style={{ borderColor: 'rgba(16, 185, 129, 0.2)' }}>
                  <span className={`badge`} style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
                    {item.expected_impact} Impact
                  </span>
                  <h4 style={{ color: 'var(--text-main)', marginBottom: '0.5rem' }}>{item.direction}</h4>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="tab-content fade-in-up">
          <div className="section-header-small" style={{ marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Paper Breakdowns</h2>
            <p style={{ color: 'var(--text-muted)' }}>Detailed extraction for each individual study.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {individual_papers.map((paper, index) => (
              <div
                key={index}
                className={`glass-panel paper-accordion ${expandedPaper === index ? 'expanded' : ''}`}
                style={{
                  padding: '1.5rem',
                  cursor: 'pointer',
                  border: expandedPaper === index ? '1px solid var(--primary-color)' : '1px solid var(--surface-border)'
                }}
                onClick={() => setExpandedPaper(expandedPaper === index ? null : index)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      background: 'rgba(99, 102, 241, 0.1)',
                      borderRadius: '8px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary-color)'
                    }}>
                      {index + 1}
                    </div>
                    <h3 style={{ fontSize: '1.1rem', margin: 0 }}>{paper.filename}</h3>
                  </div>
                  <svg
                    width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                    style={{ transform: expandedPaper === index ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}
                  >
                    <polyline points="6 9 12 15 18 9"></polyline>
                  </svg>
                </div>

                {expandedPaper === index && (
                  <div className="paper-details fade-in-up" style={{ marginTop: '2rem', cursor: 'default' }} onClick={(e) => e.stopPropagation()}>
                    <div style={{ marginBottom: '2rem' }}>
                      <h4 style={{ color: 'var(--primary-color)', marginBottom: '0.8rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Executive Summary</h4>
                      <p style={{ color: 'var(--text-main)', fontSize: '1.05rem', lineHeight: '1.7', background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--surface-border)' }}>
                        {paper.analysis.summary}
                      </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                      <div>
                        <h4 style={{ color: 'var(--accent-color)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Key Contributions</h4>
                        {paper.analysis.contributions?.map((c, i) => (
                          <div key={i} className="item-card">
                            <h5 style={{ color: 'var(--text-main)', marginBottom: '0.4rem' }}>{c.title}</h5>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{c.description}</p>
                          </div>
                        ))}
                      </div>
                      <div>
                        <h4 style={{ color: 'var(--danger)', marginBottom: '1rem', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Critical Limitations</h4>
                        {paper.analysis.limitations?.map((l, i) => (
                          <div key={i} className="item-card" style={{ borderColor: 'rgba(239, 68, 68, 0.1)' }}>
                            <span className="badge badge-high" style={{ background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', border: '1px solid rgba(239, 68, 68, 0.2)' }}>
                              {l.severity} Severity
                            </span>
                            <h5 style={{ color: 'var(--text-main)', marginBottom: '0.4rem' }}>{l.title}</h5>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{l.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalysisDashboard;
