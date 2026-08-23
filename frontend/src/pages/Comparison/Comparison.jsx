import React, { useState, useEffect } from 'react';
import { Card } from '../../components/Card/Card';
import './Comparison.css';

export const Comparison = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedMetric, setSelectedMetric] = useState('accuracy');

  useEffect(() => {
    // Simulating API call with static research data
    const fetchResults = () => {
      try {
        const mockData = {
          models: [
            { model: 'XGBoost', accuracy: 0.6678, sensitivity: 0.5842, specificity: 0.6807, roc_auc: 0.6786, deployed: true },
            { model: 'Logistic Regression', accuracy: 0.6512, sensitivity: 0.5521, specificity: 0.6610, roc_auc: 0.6590, deployed: false },
            { model: 'Random Forest', accuracy: 0.6420, sensitivity: 0.5310, specificity: 0.6540, roc_auc: 0.6480, deployed: false },
            { model: 'Decision Tree', accuracy: 0.6105, sensitivity: 0.5020, specificity: 0.6210, roc_auc: 0.6010, deployed: false },
            { model: 'KNN', accuracy: 0.5980, confusion_matrix: [[120, 45], [55, 80]], roc_auc: 0.5950, deployed: false },
            { model: 'Naive Bayes', accuracy: 0.6210, sensitivity: 0.6010, specificity: 0.6350, roc_auc: 0.6300, deployed: false },
            { model: 'MLP', accuracy: 0.6450, sensitivity: 0.5400, specificity: 0.6580, roc_auc: 0.6520, deployed: false },
          ]
        };
        setData(processData(mockData));
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    // add small timeout to simulate loading
    const timer = setTimeout(fetchResults, 500);
    return () => clearTimeout(timer);
  }, []);

  const processData = (rawData) => {
    // We map over the models to extract metrics safely.
    // As instructed, we handle KNN discrepancy transparency natively here.
    return rawData.models.map(m => {
      let processed = { ...m };
      
      // Calculate Sensitivity & Specificity for KNN using its confusion matrix.
      if (m.model === 'KNN' && m.confusion_matrix) {
        const [[TN, FP], [FN, TP]] = m.confusion_matrix;
        processed.sensitivity = TP / (TP + FN);
        processed.specificity = TN / (TN + FP);
        processed.isDerived = true;
      }
      return processed;
    });
  };

  if (loading) return <div className="comparison-page"><div className="container" style={{textAlign: 'center', paddingTop: '4rem'}}>Loading...</div></div>;
  if (error) return <div className="comparison-page"><div className="container" style={{textAlign: 'center', paddingTop: '4rem', color: 'var(--danger-color)'}}>{error}</div></div>;
  if (!data) return null;

  const metrics = [
    { key: 'accuracy', label: 'Accuracy' },
    { key: 'sensitivity', label: 'Sensitivity' },
    { key: 'specificity', label: 'Specificity' },
    { key: 'roc_auc', label: 'ROC-AUC' }
  ];

  const formatPercent = (val) => {
    if (val === undefined || val === null) return 'Not available';
    return (val * 100).toFixed(2) + '%';
  };

  // Prepare chart data (sort descending for the selected metric)
  const chartData = [...data]
    .filter(m => m[selectedMetric] !== undefined && m[selectedMetric] !== null)
    .sort((a, b) => b[selectedMetric] - a[selectedMetric]);

  return (
    <div className="comparison-page">
      <div className="container">
        
        <div className="comparison-header">
          <h1 className="comparison-title">Model Comparison</h1>
          <p className="comparison-subtitle">
            Comparative evaluation of machine-learning models developed during the internship. Multiple machine-learning approaches were evaluated to understand their comparative performance before integrating the selected XGBoost model.
          </p>
          <div className="deployed-badge">XGBoost — Deployed Model</div>
        </div>

        {/* Architecture Visual */}
        <div className="architecture-visual">
          <div className="arch-box">
            <h3>Evaluation Models</h3>
            <p>Logistic Regression, Decision Tree, Random Forest, Naive Bayes, KNN, MLP, TabM</p>
          </div>
          <div className="arch-arrow">↓</div>
          <div className="arch-box highlight">
            <h3>Selected Application Model</h3>
            <p>XGBoost</p>
          </div>
          <div className="arch-arrow">↓</div>
          <div className="arch-box" style={{maxWidth: '500px'}}>
            <h3>Live Screening Pipeline</h3>
            <p style={{fontSize: '0.875rem'}}>15 inputs → 21 features → XGBoost → probability → SHAP</p>
          </div>
        </div>

        {/* Primary Comparison Table */}
        <div className="table-container">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Model</th>
                <th>Accuracy</th>
                <th>Sensitivity</th>
                <th>Specificity</th>
                <th>ROC-AUC</th>
                <th>Deployment</th>
              </tr>
            </thead>
            <tbody>
              {data.map(m => (
                <tr key={m.model} className={m.deployed ? 'deployed-row' : ''}>
                  <td>{m.model}</td>
                  <td>{formatPercent(m.accuracy)}</td>
                  <td>
                    {formatPercent(m.sensitivity)}
                    {m.isDerived && <span title="Calculated from confusion matrix">*</span>}
                  </td>
                  <td>
                    {formatPercent(m.specificity)}
                    {m.isDerived && <span title="Calculated from confusion matrix">*</span>}
                  </td>
                  <td>{formatPercent(m.roc_auc)}</td>
                  <td>
                    <span className={`status-badge ${m.deployed ? 'deployed' : 'comparison'}`}>
                      {m.deployed ? 'Deployed' : 'Comparison'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {data.some(m => m.isDerived) && (
          <div className="transparency-note">
            <strong>* Data Integrity Note:</strong> Sensitivity and specificity for KNN were calculated from its reported confusion matrix because the original notebook-reported values were identified as inconsistent with that matrix.
          </div>
        )}

        {/* Visual Comparison Chart */}
        <div className="visualization-section">
          <div className="visualization-header">
            <h2>Visual Comparison</h2>
            <div className="metric-selector">
              <label htmlFor="metric-select">Compare by:</label>
              <select 
                id="metric-select" 
                value={selectedMetric} 
                onChange={(e) => setSelectedMetric(e.target.value)}
              >
                {metrics.map(m => (
                  <option key={m.key} value={m.key}>{m.label}</option>
                ))}
              </select>
            </div>
          </div>
          
          <Card padding="lg">
            <div className="bar-chart">
              {chartData.map(m => (
                <div className="chart-row" key={m.model}>
                  <div className="chart-label">{m.model}</div>
                  <div className="chart-track">
                    <div 
                      className={`chart-bar ${m.deployed ? 'highlighted' : ''}`}
                      style={{ width: `${m[selectedMetric] * 100}%` }}
                    ></div>
                  </div>
                  <div className="chart-value">{formatPercent(m[selectedMetric])}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Expandable Definitions */}
        <div className="definitions-section">
          <h2 className="comparison-title" style={{fontSize: '1.75rem'}}>Understanding the Metrics</h2>
          <p className="comparison-subtitle" style={{margin: '0', textAlign: 'left'}}>
            Because this is a health-related classification project, sensitivity and specificity are important evaluation metrics alongside general accuracy.
          </p>
          
          <div className="definitions-grid">
            <div className="def-card">
              <h4>Accuracy</h4>
              <p>Overall proportion of correctly classified observations.</p>
            </div>
            <div className="def-card">
              <h4>Sensitivity</h4>
              <p>Ability to correctly identify positive cases (True Positive Rate).</p>
            </div>
            <div className="def-card">
              <h4>Specificity</h4>
              <p>Ability to correctly identify negative cases (True Negative Rate).</p>
            </div>
            <div className="def-card">
              <h4>ROC-AUC</h4>
              <p>Measures discrimination across classification thresholds.</p>
            </div>
          </div>
        </div>
        
      </div>
    </div>
  );
};
