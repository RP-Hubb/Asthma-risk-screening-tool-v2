import React, { useState } from 'react';
import { Button } from '../../components/Button/Button';
import './Hero.css';

export const Hero = ({ navigateTo }) => {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  return (
    <section className="hero-section container">
      <div className="hero-content animate-slide-up">
        <div className="hero-badge mono">XGBOOST CLASSIFIER // RESEARCH MODEL</div>
        <h1 className="hero-title">Asthma Risk Screening Tool</h1>
        <p className="hero-description">
          A sophisticated clinical instrument utilizing a trained XGBoost machine-learning
          model to estimate asthma risk from demographic and clinical factors, paired with
          SHAP for transparent explainability.
        </p>
        <div className="hero-actions">
          <Button variant="primary" size="lg" onClick={() => navigateTo('screening')}>
            [ INITIATE SCREENING ]
          </Button>
          <Button variant="secondary" size="lg" onClick={() => navigateTo('methodology')}>
            [ SYSTEM ARCHITECTURE ]
          </Button>
        </div>
      </div>

      <div
        className="hero-visual animate-fade-in"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ animationDelay: '0.2s' }}
      >
        <div 
          className="ai-core-container" 
          style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
        >
          <div className="scanner-grid"></div>
          <div className="ai-core">
            <div className="core-center"></div>
            <div className="core-ring ring-1"><div className="core-node"></div></div>
            <div className="core-ring ring-2"><div className="core-node delay-1"></div></div>
            <div className="core-ring ring-3"><div className="core-node delay-2"></div></div>
            <div className="core-ring ring-4"><div className="core-node delay-1"></div></div>
            <div className="core-ring ring-5"><div className="core-node delay-2"></div></div>
            <div className="core-ring ring-6"><div className="core-node"></div></div>
          </div>
        </div>
      </div>
    </section>
  );
};
