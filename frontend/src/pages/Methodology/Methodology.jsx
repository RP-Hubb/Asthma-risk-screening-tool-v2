import React, { useState } from 'react';
import {
  Database,
  Search,
  Settings,
  BarChart2,
  Cpu,
  BrainCircuit,
  Server,
  Layers,
  ChevronDown,
  ChevronUp,
  Activity,
  CheckCircle2,
  ShieldCheck,
  Code
} from 'lucide-react';
import './Methodology.css';

const TimelineNode = ({ icon: Icon, title, stage, children }) => (
  <div className="methodology-card">
    <div className="methodology-card-header">
      <div className="stage-badge">{stage}</div>
      <div className="icon-wrapper">
        <Icon size={24} />
      </div>
      <h2>{title}</h2>
    </div>
    <div className="methodology-card-body">
      {children}
    </div>
  </div>
);

const ExpandableSection = ({ title, children }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="expandable-section">
      <button
        className="expand-btn"
        onClick={() => setIsExpanded(!isExpanded)}
        aria-expanded={isExpanded}
      >
        {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        {title}
      </button>
      {isExpanded && <div className="feature-grid">{children}</div>}
    </div>
  );
};

export const Methodology = () => {
  return (
    <div className="methodology-page">
      {/* 1. METHODOLOGY HERO */}
      <section className="methodology-hero">
        <div className="container hero-container">
          <h1>Methodology</h1>
          <p className="hero-subtitle">
            From healthcare data to an explainable machine-learning screening system
          </p>
          <p className="hero-description">
            A comprehensive overview of the research journey exploring asthma risk classification through rigorous data processing, model evaluation, and Explainable AI.
          </p>
          <div className="methodology-badges">
            <span className="methodology-badge"><Database size={16} /> 15 Original Inputs</span>
            <span className="methodology-badge"><Settings size={16} /> 21 Model Features</span>
            <span className="methodology-badge"><BrainCircuit size={16} /> XGBoost</span>
            <span className="methodology-badge"><Activity size={16} /> SHAP Explainability</span>
          </div>
        </div>
      </section>

      <div className="container content-container">

        {/* 2. RESEARCH WORKFLOW (TIMELINE) */}
        <section className="methodology-section">
          <h2 className="section-title">Research Workflow</h2>

          <div className="vertical-timeline">
            <TimelineNode icon={Database} title="Dataset & Problem Definition" stage="01">
              <p>
                The foundation of this project is based on the Behavioral Risk Factor Surveillance System (BRFSS) dataset. The objective is <strong>asthma risk screening / classification</strong>—estimating the probability that an individual may have asthma based on self-reported health and demographic indicators.
              </p>
              <p className="clinical-note">
                <em>Note: This application provides a machine-learning-based screening estimate for educational and research purposes. It does not perform medical diagnosis.</em>
              </p>
            </TimelineNode>

            <TimelineNode icon={Search} title="Data Understanding & EDA" stage="02">
              <p>
                Exploratory Data Analysis (EDA) was performed in a Jupyter Notebook to understand the distribution of variables, identify missing values, and analyze the target class imbalance. The analysis informed the preprocessing strategy and highlighted the necessity of appropriate evaluation metrics beyond raw accuracy.
              </p>
            </TimelineNode>

            <TimelineNode icon={Settings} title="Data Preprocessing" stage="03">
              <p>
                The preprocessing pipeline strictly transforms the 15 original inputs into 21 model features. No feature scaling, PCA, or synthetic feature engineering was applied in the final deployed pipeline. Categorical variables were properly mapped, and one-hot encoding was applied where required.
              </p>
            </TimelineNode>

            <TimelineNode icon={Layers} title="Class Balancing" stage="04">
              <p>
                Due to an inherent class imbalance in the dataset, balancing strategies were required during model training to prevent the classifiers from biasing heavily toward the negative class.
              </p>
              <ul className="bullet-list">
                <li><strong>Logistic Regression, Decision Tree, Random Forest:</strong> Initialized with <code>class_weight="balanced"</code> to automatically adjust weights inversely proportional to class frequencies.</li>
                <li><strong>XGBoost:</strong> Configured using the <code>scale_pos_weight</code> hyperparameter (calculated as the ratio of negative to positive instances).</li>
              </ul>
            </TimelineNode>

            <TimelineNode icon={Cpu} title="Model Development & Evaluation" stage="05">
              <p>
                Multiple classification models were developed and compared during the research phase.
                The evaluation focused on Accuracy, Sensitivity, Specificity, and ROC-AUC metrics to ensure clinical viability.
              </p>
            </TimelineNode>

            <TimelineNode icon={BrainCircuit} title="XGBoost Deployment" stage="06">
              <p>
                While multiple models were evaluated to establish a performance baseline, only XGBoost was integrated into the live prediction pipeline due to its balance of performance and explainability.
              </p>
            </TimelineNode>

            <TimelineNode icon={Activity} title="SHAP Explainability" stage="07">
              <p>
                To provide transparency, SHAP (SHapley Additive exPlanations) was integrated into the pipeline to explain individual predictions. It describes how features influenced the model's output; it does not establish medical causation.
              </p>
            </TimelineNode>

            <TimelineNode icon={Server} title="Application Architecture" stage="08">
              <p>
                The final application separates the frontend user interface from the Python machine-learning backend, communicating via a robust FastAPI REST endpoint.
              </p>
            </TimelineNode>
          </div>
        </section>

        {/* 3. EXACT FEATURE PIPELINE */}
        <section className="methodology-section">
          <h2 className="section-title">Exact Feature Pipeline</h2>
          <div className="pipeline-card">
            <h3>From 15 Inputs to 21 Model Features</h3>
            <div className="flow-diagram horizontal-flow">
              <div className="flow-box">15 Original Inputs</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">Exact Preprocessing</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">Categorical Encoding</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box highlight">21 Model Features</div>
            </div>

            <ExpandableSection title="View 21 Model Features">
              <div className="feature-item"><CheckCircle2 size={16} /> HeartDisease (Binary)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> BMI (Numeric)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Smoking (Binary)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> AlcoholDrinking (Binary)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Stroke (Binary)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> PhysicalHealth (Numeric)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> MentalHealth (Numeric)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> DiffWalking (Binary)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Sex (Binary mapped)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> AgeCategory (Ordinal)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> PhysicalActivity (Binary)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> GenHealth (Ordinal)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> SleepTime (Numeric)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Race_Asian (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Race_Black (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Race_Hispanic (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Race_Other (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Race_White (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Diabetic_No, borderline (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Diabetic_Yes (OHE)</div>
              <div className="feature-item"><CheckCircle2 size={16} /> Diabetic_Yes (during pregnancy) (OHE)</div>
            </ExpandableSection>
          </div>
        </section>

        {/* 4. MODEL EVALUATION */}
        <section className="methodology-section">
          <h2 className="section-title">Model Evaluation</h2>

          <div className="models-grid">
            <div className="model-box">Logistic Regression</div>
            <div className="model-box">Decision Tree</div>
            <div className="model-box">Random Forest</div>
            <div className="model-box">Naive Bayes</div>
            <div className="model-box">KNN</div>
            <div className="model-box">MLP</div>
            <div className="model-box">TabM</div>
          </div>

          <div className="metrics-card mt-2">
            <div className="metrics-header">
              <h3>XGBoost</h3>
              <span className="deployed-badge">Currently Deployed</span>
            </div>
            <div className="metrics-grid">
              <div className="metric-item">
                <span className="metric-label">Accuracy</span>
                <span className="metric-value">66.78%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Sensitivity</span>
                <span className="metric-value">58.42%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">Specificity</span>
                <span className="metric-value">68.07%</span>
              </div>
              <div className="metric-item">
                <span className="metric-label">ROC-AUC</span>
                <span className="metric-value">67.86%</span>
              </div>
            </div>
          </div>
        </section>

        {/* 5. SHAP EXPLAINABILITY */}
        <section className="methodology-section">
          <h2 className="section-title">SHAP Explainability</h2>
          <div className="pipeline-card">
            <div className="flow-diagram vertical-flow">
              <div className="flow-box">XGBoost</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">TreeExplainer</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box">21 Feature Contributions</div>
              <div className="flow-arrow">↓</div>
              <div className="flow-box highlight">Human-readable explanation</div>
            </div>
          </div>
        </section>

        {/* 6. LIVE APPLICATION ARCHITECTURE */}
        <section className="methodology-section">
          <h2 className="section-title">Live Application Architecture</h2>
          <div className="architecture-card">
            <div className="arch-flow">
              <div className="arch-box frontend">React + Vite</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">Screening Interface</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box backend">FastAPI</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">Input Validation</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">Exact Preprocessing</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box">21 Features</div>
              <div className="arch-arrow">↓</div>
              <div className="arch-box ml">Saved XGBoost</div>

              <div className="arch-split">
                <div className="arch-branch">
                  <div className="arch-arrow">↓</div>
                  <div className="arch-box">Probability</div>
                </div>
                <div className="arch-branch">
                  <div className="arch-arrow">↓</div>
                  <div className="arch-box">SHAP</div>
                </div>
              </div>

              <div className="arch-join">
                <div className="arch-arrow">↓</div>
                <div className="arch-box highlight">Result Dashboard</div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. INTERNSHIP CONTRIBUTIONS */}
        <section className="methodology-section">
          <h2 className="section-title">Internship Contributions</h2>
          <div className="contributions-grid">
            <div className="contribution-item"><Code size={20} /> Dataset investigation & EDA</div>
            <div className="contribution-item"><Code size={20} /> Data preprocessing pipeline</div>
            <div className="contribution-item"><Code size={20} /> Classification model development</div>
            <div className="contribution-item"><Code size={20} /> Model evaluation & comparison</div>
            <div className="contribution-item"><Code size={20} /> XGBoost & SHAP integration</div>
            <div className="contribution-item"><Code size={20} /> Machine Learning API development</div>
            <div className="contribution-item"><Code size={20} /> Interactive application design</div>
          </div>
        </section>

      </div>
    </div>
  );
};
