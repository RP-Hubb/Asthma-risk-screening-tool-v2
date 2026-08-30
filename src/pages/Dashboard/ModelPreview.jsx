import React from 'react';
import { Progress } from '../../components/Progress/Progress';
import { Button } from '../../components/Button/Button';
import { Card } from '../../components/Card/Card';

export const ModelPreview = ({ navigateTo }) => {
  return (
    <Card hoverable padding="lg">
      <div className="card-header" style={{ marginBottom: '1.5rem' }}>
        <div className="icon-wrapper" style={{ background: 'var(--gradient-accent)', color: 'white' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
        </div>
        <h3 style={{ fontSize: '1.5rem' }}>Model Snapshot</h3>
      </div>
      <p className="dashboard-text" style={{ marginBottom: '1.5rem' }}>
        A quick look at the deployed XGBoost model performance metrics on the test set.
      </p>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', marginBottom: '2rem' }}>
        <Progress value={67.86} label="ROC-AUC" showValue />
        <Progress value={66.78} label="Accuracy" showValue />
        <Progress value={58.42} label="Sensitivity" showValue />
        <Progress value={68.07} label="Specificity" showValue />
      </div>
      
      <Button variant="outline" isFullWidth onClick={() => navigateTo('comparison')}>
        Model Comparison &rarr;
      </Button>
    </Card>
  );
};
