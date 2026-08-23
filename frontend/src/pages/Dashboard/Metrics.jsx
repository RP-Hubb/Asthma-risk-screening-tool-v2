import React from 'react';
import { Card } from '../../components/Card/Card';
import './Metrics.css';

const metricData = [
  { label: 'Original Predictors', value: '15', delay: '0.1s' },
  { label: 'Model Features', value: '21', delay: '0.2s' },
  { label: 'Deployed Model', value: 'XGBoost', delay: '0.3s' },
  { label: 'ROC-AUC', value: '67.86%', delay: '0.4s' }
];

export const Metrics = () => {
  return (
    <div className="metrics-section container">
      <div className="metrics-grid">
        {metricData.map((m, idx) => (
          <Card key={idx} hoverable padding="md" className="metric-card animate-slide-up" style={{ animationDelay: m.delay }}>
            <div className="metric-value">{m.value}</div>
            <div className="metric-label">{m.label}</div>
          </Card>
        ))}
      </div>
    </div>
  );
};
