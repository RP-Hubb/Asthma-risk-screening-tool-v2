import React from 'react';
import { Card } from '../../components/Card/Card';

export const Features = () => {
  return (
    <section className="dashboard-section container">
      <div className="section-header text-center">
        <h2>System Capabilities</h2>
      </div>
      <div className="dashboard-grid">
        <Card hoverable padding="lg">
          <div className="card-header">
            <div className="icon-wrapper" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
            </div>
            <h3>AI-Powered Screening</h3>
          </div>
          <p className="dashboard-text">
            Model-estimated asthma probability using the strictly verified and saved XGBoost model.
          </p>
        </Card>
        
        <Card hoverable padding="lg">
          <div className="card-header">
            <div className="icon-wrapper" style={{ background: 'var(--gradient-accent)', color: 'white' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            </div>
            <h3>Explainable AI</h3>
          </div>
          <p className="dashboard-text">
            Understand which specific features influenced the model's prediction using state-of-the-art SHAP analysis.
          </p>
        </Card>
        
        <Card hoverable padding="lg">
          <div className="card-header">
            <div className="icon-wrapper" style={{ background: 'var(--gradient-primary)', color: 'white' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </div>
            <h3>Research-Based</h3>
          </div>
          <p className="dashboard-text">
            Built firmly around the actual machine-learning pipeline developed and validated during the internship research.
          </p>
        </Card>
        
        <Card hoverable padding="lg">
          <div className="card-header">
            <div className="icon-wrapper" style={{ background: 'var(--gradient-accent)', color: 'white' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </div>
            <h3>Transparent</h3>
          </div>
          <p className="dashboard-text">
            Shows the exact methodology and model-performance comparison rather than hiding the ML process as a black box.
          </p>
        </Card>
      </div>
    </section>
  );
};

