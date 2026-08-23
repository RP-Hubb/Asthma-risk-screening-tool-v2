import React, { useState } from 'react';
import './Pipeline.css';

const pipelineStages = [
  { id: 1, title: '15 Original Inputs', desc: 'The screening interface collects the exact original predictors used by the internship model.' },
  { id: 2, title: 'Exact Preprocessing', desc: 'The raw inputs are transformed using the verified internship preprocessing pipeline.' },
  { id: 3, title: '21 Model Features', desc: 'The processed representation is validated against the exact feature schema.' },
  { id: 4, title: 'XGBoost', desc: 'The saved internship XGBoost model generates the prediction probability.' },
  { id: 5, title: 'Risk Probability', desc: 'A risk estimate is calculated from the model output.' },
  { id: 6, title: 'SHAP Explanation', desc: 'SHAP explains which model features contributed toward or away from the prediction.' }
];

export const Pipeline = () => {
  const [activeStage, setActiveStage] = useState(null);

  return (
    <section className="dashboard-section pipeline-section bg-tertiary">
      <div className="container">
        <div className="section-header">
          <h2>How It Works</h2>
          <p className="dashboard-text mx-auto" style={{ maxWidth: '600px' }}>
            A transparent view of the internal machine learning architecture, exactly as verified in the internship ML pipeline specification.
          </p>
        </div>
        
        <div className="pipeline-container">
          {pipelineStages.map((stage, index) => (
            <div 
              key={stage.id}
              className={`pipeline-stage ${activeStage === stage.id ? 'active' : ''}`}
              onMouseEnter={() => setActiveStage(stage.id)}
              onMouseLeave={() => setActiveStage(null)}
            >
              <div className="stage-marker">
                <div className="stage-dot"></div>
                {index < pipelineStages.length - 1 && <div className="stage-line"></div>}
              </div>
              <div className="stage-content">
                <h4 className="stage-title">{stage.title}</h4>
                <p className="stage-desc">{stage.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
