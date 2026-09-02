import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import './Result.css';

export const Result = ({ result, navigateTo }) => {
  const [animatedProb, setAnimatedProb] = useState(0);
  const [showAllShap, setShowAllShap] = useState(false);

  useEffect(() => {
    if (result && result.probability) {
      const targetProb = Math.round(result.probability * 100);
      let start = 0;
      const duration = 1500;
      const increment = targetProb / (duration / 16);
      
      const animate = () => {
        start += increment;
        if (start < targetProb) {
          setAnimatedProb(Math.floor(start));
          requestAnimationFrame(animate);
        } else {
          setAnimatedProb(targetProb);
        }
      };
      
      // Respect reduced motion
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) {
        setAnimatedProb(targetProb);
      } else {
        requestAnimationFrame(animate);
      }
    }
  }, [result]);

  if (!result) {
    return (
      <div className="result-page">
        <div className="container result-container">
          <Card className="empty-state">
            <h2 className="result-title">No screening result yet</h2>
            <p className="screening-subtitle" style={{ marginBottom: '2rem' }}>
              Complete a screening assessment to view your model-estimated probability and SHAP explanation.
            </p>
            <Button variant="primary" onClick={() => navigateTo('screening')}>Start Risk Screening</Button>
          </Card>
        </div>
      </div>
    );
  }

  const probPercent = Math.round(result.probability * 100);
  
  // Prepare SHAP values
  const contributions = result.explanation.contributions || [];
  // Sort by absolute magnitude descending
  const sortedContributions = [...contributions].sort((a, b) => Math.abs(b.value) - Math.abs(a.value));
  
  const displayContributions = showAllShap ? sortedContributions : sortedContributions.slice(0, 5);
  const maxAbsValue = Math.max(...sortedContributions.map(c => Math.abs(c.value)));

  const topPos = sortedContributions.filter(c => c.value > 0).slice(0, 2).map(c => c.feature);
  const topNeg = sortedContributions.filter(c => c.value < 0).slice(0, 2).map(c => c.feature);

  return (
    <div className="result-page">
      <div className="container result-container">
        
        <div className="result-header">
          <h1 className="result-title">Model-Estimated Asthma Probability</h1>
          <p className="screening-subtitle">
            This percentage represents the probability estimated by the trained XGBoost model based on the information provided.
          </p>
        </div>

        <Card padding="lg">
          {/* Enhanced Probability Visualization */}
          <div className="gauge-container">
            <svg className="gauge-svg" viewBox="0 0 100 100" aria-label={`Estimated probability: ${probPercent}%`}>
              <defs>
                <linearGradient id="probGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary-color)" />
                  <stop offset="100%" stopColor="var(--accent-color)" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2.5" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Wind / Airflow background */}
              <path 
                d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" 
                transform="translate(26, 26) scale(2)"
                fill="none" 
                stroke="var(--border-color)" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                opacity="0.3"
              />

              <circle className="gauge-bg" cx="50" cy="50" r="42" strokeWidth="4" />
              <circle 
                className="gauge-progress" 
                cx="50" 
                cy="50" 
                r="42" 
                strokeWidth="4"
                stroke="url(#probGradient)"
                strokeDasharray={`${(animatedProb / 100) * 263.89} 263.89`}
                transform="rotate(-90 50 50)"
                filter="url(#glow)"
              />
              
              {/* Dynamic wind icon that fills with probability */}
              <path 
                d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2" 
                transform="translate(26, 26) scale(2)"
                fill="none" 
                stroke="url(#probGradient)" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
                opacity={0.2 + (animatedProb / 100) * 0.8}
                filter="url(#glow)"
                style={{ animation: 'pulseCore 3s ease-in-out infinite alternate' }}
              />
              
              <text className="gauge-text" x="50" y="48" style={{ fontWeight: 800, fill: 'var(--text-primary)', textShadow: '0 2px 10px rgba(47, 85, 212, 0.4)' }}>{animatedProb}%</text>
              <text className="gauge-label" x="50" y="68" style={{ fontSize: '0.45rem', fill: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Risk Level</text>
            </svg>
          </div>

          <div className="metadata-row">
            <div className="metadata-item">
              <span className="metadata-label">Model</span>
              <span className="metadata-value">XGBoost</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">Input Variables</span>
              <span className="metadata-value">15</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">Model Features</span>
              <span className="metadata-value">21</span>
            </div>
            <div className="metadata-item">
              <span className="metadata-label">Explainability</span>
              <span className="metadata-value">SHAP</span>
            </div>
          </div>

          <p className="result-disclaimer">
            This tool is intended for educational and research screening purposes and is not a medical diagnosis. It should not replace evaluation by a qualified healthcare professional.
          </p>
        </Card>

        {/* SHAP Explainability Section */}
        <div className="shap-section">
          <div className="shap-header">
            <h2 className="shap-title">Why did the model make this prediction?</h2>
            <p className="shap-description">
              SHAP (SHapley Additive exPlanations) shows how individual model features contributed to this specific prediction.
            </p>
          </div>

          <div className="shap-summary-text">
            The features with the largest absolute contributions to this prediction were <strong>{sortedContributions.slice(0,3).map(c=>c.feature).join(', ')}</strong>.
            <br/><br/>
            {topPos.length > 0 && <span>Features like {topPos.join(' and ')} contributed toward a higher probability. </span>}
            {topNeg.length > 0 && <span>Features like {topNeg.join(' and ')} contributed toward a lower probability.</span>}
          </div>

          <Card padding="lg">
            <div className="shap-legend">
              <div className="shap-legend-item">
                <div className="legend-color positive"></div>
                <span>Pushed probability higher</span>
              </div>
              <div className="shap-legend-item">
                <div className="legend-color negative"></div>
                <span>Pushed probability lower</span>
              </div>
            </div>

            <div className="shap-chart" role="region" aria-label="SHAP feature contributions">
              {displayContributions.map((contrib, idx) => {
                const isPositive = contrib.value > 0;
                // Calculate width relative to the max absolute value in the dataset for a consistent scale
                const widthPercent = (Math.abs(contrib.value) / maxAbsValue) * 100;
                
                return (
                  <div key={idx} className="shap-bar-container" tabIndex="0">
                    <div className="shap-label" title={contrib.feature}>{contrib.feature}</div>
                    <div className="shap-bar-track">
                      <div className="shap-baseline"></div>
                      <div 
                        className={`shap-bar ${isPositive ? 'positive' : 'negative'}`} 
                        style={{ width: `${widthPercent}%` }}
                      ></div>
                      <div className="shap-value">{contrib.value > 0 ? '+' : ''}{contrib.value.toFixed(3)}</div>
                    </div>
                    
                    {/* Tooltip */}
                    <div className="shap-tooltip">
                      <p><strong>{contrib.feature}</strong></p>
                      <p>SHAP Value: {contrib.value.toFixed(4)}</p>
                      <p>Direction: {isPositive ? 'Toward positive class' : 'Away from positive class'}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {!showAllShap && sortedContributions.length > 5 && (
              <div className="shap-expand-btn">
                <Button variant="ghost" onClick={() => setShowAllShap(true)}>
                  View all 21 model features
                </Button>
              </div>
            )}
            {showAllShap && (
              <div className="shap-expand-btn">
                <Button variant="ghost" onClick={() => setShowAllShap(false)}>
                  Show top features
                </Button>
              </div>
            )}
          </Card>
        </div>

        {/* Transparency Section */}
        <div className="transparency-section">
          <h3 className="shap-title" style={{textAlign: 'center'}}>How this result was generated</h3>
          <div className="flow-diagram">
            <span className="flow-diagram-step">15 original inputs</span>
            <span>↓</span>
            <span className="flow-diagram-step">Internship preprocessing</span>
            <span>↓</span>
            <span className="flow-diagram-step">21 model features</span>
            <span>↓</span>
            <span className="flow-diagram-step">Saved XGBoost model</span>
            <span>↓</span>
            <span className="flow-diagram-step">Prediction probability</span>
            <span>↓</span>
            <span className="flow-diagram-step">SHAP explanation</span>
          </div>
        </div>

        {/* Actions */}
        <div className="action-buttons">
          <Button variant="primary" onClick={() => navigateTo('screening')}>New Screening</Button>
          <Button variant="outline" onClick={() => navigateTo('dashboard')}>Back to Dashboard</Button>
        </div>

      </div>
    </div>
  );
};
