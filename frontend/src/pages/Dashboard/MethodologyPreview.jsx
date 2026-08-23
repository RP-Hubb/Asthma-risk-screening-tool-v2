import React from 'react';
import './MethodologyPreview.css';

const steps = [
  'Data Understanding',
  'Preprocessing',
  'EDA',
  'Model Development',
  'Evaluation',
  'XGBoost',
  'SHAP',
  'Application'
];

export const MethodologyPreview = ({ navigateTo }) => {
  return (
    <section className="dashboard-section container" style={{ padding: '4rem 0', borderTop: '1px solid var(--border-color)' }}>
      <div className="section-header">
        <h2>Internship Methodology</h2>
        <p className="dashboard-text">
          Follow the actual research pipeline that produced this application.
        </p>
      </div>
      
      <div className="methodology-timeline">
        {steps.map((step, idx) => (
          <div key={idx} className="timeline-item">
            <div className="timeline-node animate-fade-in" style={{ animationDelay: `${idx * 0.1}s` }}>
              {idx + 1}
            </div>
            <div className="timeline-label animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              {step}
            </div>
          </div>
        ))}
        <div className="timeline-track"></div>
      </div>
    </section>
  );
};
