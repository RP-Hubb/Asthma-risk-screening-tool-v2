import React from 'react';
import { Hero } from './Hero';
import { Metrics } from './Metrics';
import { Pipeline } from './Pipeline';
import { Features } from './Features';
import { ModelPreview } from './ModelPreview';
import { MethodologyPreview } from './MethodologyPreview';
import { Button } from '../../components/Button/Button';
import { Card } from '../../components/Card/Card';
import './Dashboard.css';

export const Dashboard = ({ navigateTo }) => {
  return (
    <div className="dashboard">
      <Hero navigateTo={navigateTo} />
      <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
        <Metrics />
      </div>
      <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
        <Features />
      </div>
      <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
        <Pipeline />
      </div>
      
      <div className="dashboard-grid container animate-slide-up" style={{ animationDelay: '0.4s' }}>
        <ModelPreview navigateTo={navigateTo} />
        <Card hoverable padding="lg" className="shap-preview">
          <div className="card-header border-bottom">
            <div className="flex-between w-100">
              <h3 className="mono">EXPLAINABILITY [SHAP]</h3>
              <span className="badge-technical">LIVE PREVIEW</span>
            </div>
          </div>
          <p className="dashboard-text">
            Post-screening, SHAP values explicitly identify which clinical features drive the predictive model's probability estimate. 
          </p>
          <div className="shap-visual-mock">
            <div className="shap-row">
              <div className="shap-label">RACE: WHITE</div>
              <div className="shap-track"><div className="shap-bar shap-positive" style={{ width: '80%' }}></div></div>
              <div className="shap-val">+0.42</div>
            </div>
            <div className="shap-row">
              <div className="shap-label">SMOKING: YES</div>
              <div className="shap-track"><div className="shap-bar shap-positive" style={{ width: '60%' }}></div></div>
              <div className="shap-val">+0.31</div>
            </div>
            <div className="shap-row">
              <div className="shap-label">ACTIVITY: HIGH</div>
              <div className="shap-track"><div className="shap-bar shap-negative" style={{ width: '40%' }}></div></div>
              <div className="shap-val">-0.18</div>
            </div>
          </div>
          <div className="mt-4">
            <Button variant="outline" onClick={() => navigateTo('methodology')}>[ READ METHODOLOGY ]</Button>
          </div>
        </Card>
      </div>

      <div className="animate-slide-up" style={{ animationDelay: '0.5s' }}>
        <MethodologyPreview navigateTo={navigateTo} />
      </div>

      <section className="dashboard-cta-section container text-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <div className="cta-box">
          <h2 className="mono">INITIATE RISK SCREENING</h2>
          <p className="dashboard-text mx-auto" style={{ maxWidth: '600px', marginBottom: '2rem' }}>
            System will require patient demographic and clinical feature inputs to generate an estimated risk probability based on the XGBoost schema.
          </p>
          <Button variant="primary" size="lg" onClick={() => navigateTo('screening')}>[ LAUNCH SCREENING MODULE ]</Button>
        </div>
      </section>
    </div>
  );
};
