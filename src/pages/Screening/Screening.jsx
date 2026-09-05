import React, { useState } from 'react';
import { Card } from '../../components/Card/Card';
import { Button } from '../../components/Button/Button';
import { Input, Select } from '../../components/Input/Input';
import { RadioGroup } from '../../components/RadioGroup/RadioGroup';
import './Screening.css';

const INITIAL_STATE = {
  HeartDisease: '',
  Stroke: '',
  Diabetic: '',
  Smoking: '',
  AlcoholDrinking: '',
  PhysicalActivity: '',
  BMI: '',
  PhysicalHealth: '',
  MentalHealth: '',
  DiffWalking: '',
  SleepTime: '',
  Sex: '',
  AgeCategory: '',
  Race: '',
  GenHealth: ''
};

const YES_NO_OPTIONS = [
  { label: 'Yes', value: 'Yes' },
  { label: 'No', value: 'No' }
];

const DIABETIC_OPTIONS = [
  { label: 'No', value: 'No' },
  { label: 'No, borderline diabetes', value: 'No, borderline diabetes' },
  { label: 'Yes', value: 'Yes' },
  { label: 'Yes (during pregnancy)', value: 'Yes (during pregnancy)' }
];

const AGE_OPTIONS = [
  { label: '18-24', value: '18-24' },
  { label: '25-29', value: '25-29' },
  { label: '30-34', value: '30-34' },
  { label: '35-39', value: '35-39' },
  { label: '40-44', value: '40-44' },
  { label: '45-49', value: '45-49' },
  { label: '50-54', value: '50-54' },
  { label: '55-59', value: '55-59' },
  { label: '60-64', value: '60-64' },
  { label: '65-69', value: '65-69' },
  { label: '70-74', value: '70-74' },
  { label: '75-79', value: '75-79' },
  { label: '80 or older', value: '80 or older' }
];

const RACE_OPTIONS = [
  { label: 'Asian', value: 'Asian' },
  { label: 'Black', value: 'Black' },
  { label: 'Hispanic', value: 'Hispanic' },
  { label: 'White', value: 'White' },
  { label: 'Other', value: 'Other' }
];

const GEN_HEALTH_OPTIONS = [
  { label: 'Poor', value: 'Poor' },
  { label: 'Fair', value: 'Fair' },
  { label: 'Good', value: 'Good' },
  { label: 'Very good', value: 'Very good' },
  { label: 'Excellent', value: 'Excellent' }
];

const STEPS = [
  'Health Conditions',
  'Lifestyle',
  'Health Factors',
  'Demographics',
  'Review'
];

export const Screening = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [apiState, setApiState] = useState('idle'); // idle, loading, success, error
  const [apiError, setApiError] = useState('');
  const [result, setResult] = useState(null);

  const handleChange = (field, value) => {
    // Strictly prevent negative values and invalid characters for numeric inputs
    if (['BMI', 'PhysicalHealth', 'MentalHealth', 'SleepTime'].includes(field)) {
      if (typeof value === 'string') {
        value = value.replace(/[-+eE]/g, '');
      }
      if (value !== '' && !isNaN(value) && Number(value) < 0) {
        value = Math.abs(Number(value)).toString();
      }
    }

    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user types
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};
    let isValid = true;

    const checkRequired = (fields) => {
      fields.forEach(field => {
        if (formData[field] === '' || formData[field] === undefined) {
          newErrors[field] = 'This field is required';
          isValid = false;
        }
      });
    };

    if (step === 1) {
      checkRequired(['HeartDisease', 'Stroke', 'Diabetic']);
    } else if (step === 2) {
      checkRequired(['Smoking', 'AlcoholDrinking', 'PhysicalActivity']);
    } else if (step === 3) {
      checkRequired(['BMI', 'PhysicalHealth', 'MentalHealth', 'DiffWalking', 'SleepTime']);

      // Numeric validations
      if (formData.BMI && (isNaN(formData.BMI) || formData.BMI <= 10 || formData.BMI >= 100)) {
        newErrors.BMI = 'Please enter a valid BMI (10-100)';
        isValid = false;
      }
      if (formData.PhysicalHealth && (isNaN(formData.PhysicalHealth) || formData.PhysicalHealth < 0 || formData.PhysicalHealth > 30)) {
        newErrors.PhysicalHealth = 'Must be between 0 and 30';
        isValid = false;
      }
      if (formData.MentalHealth && (isNaN(formData.MentalHealth) || formData.MentalHealth < 0 || formData.MentalHealth > 30)) {
        newErrors.MentalHealth = 'Must be between 0 and 30';
        isValid = false;
      }
      if (formData.SleepTime && (isNaN(formData.SleepTime) || formData.SleepTime < 0 || formData.SleepTime > 24)) {
        newErrors.SleepTime = 'Must be between 0 and 24';
        isValid = false;
      }
    } else if (step === 4) {
      checkRequired(['Sex', 'AgeCategory', 'Race', 'GenHealth']);
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = async () => {
    if (!validateStep(4)) return; // Final safety check

    setApiState('loading');
    setApiError('');

    try {
      // Ensure numeric types for the payload
      const payload = {
        ...formData,
        BMI: parseFloat(formData.BMI),
        PhysicalHealth: parseInt(formData.PhysicalHealth, 10),
        MentalHealth: parseInt(formData.MentalHealth, 10),
        SleepTime: parseInt(formData.SleepTime, 10)
      };

      const response = await fetch((import.meta.env.VITE_API_URL || '/api') + '/predict', {

        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.detail || 'Failed to communicate with the prediction server.');
      }

      const data = await response.json();
      setResult(data);
      setApiState('success');

    } catch (err) {
      console.error("Prediction API Error:", err);
      setApiError(err.message || 'An unexpected error occurred.');
      setApiState('error');
    }
  };

  if (apiState === 'loading') {
    return (
      <div className="screening-page">
        <div className="container">
          <Card className="analysis-state">
            <div className="analysis-spinner"></div>
            <h2>Preparing your assessment</h2>
            <div className="analysis-steps">
              <div className="analysis-step done">
                <span className="analysis-step-icon">✓</span> Validating 15 health factors
              </div>
              <div className="analysis-step done">
                <span className="analysis-step-icon">✓</span> Exact pipeline preprocessing
              </div>
              <div className="analysis-step active">
                <span className="analysis-step-icon">○</span> Running XGBoost analysis...
              </div>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (apiState === 'error') {
    return (
      <div className="screening-page">
        <div className="container" style={{ maxWidth: '600px' }}>
          <Card>
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <h2 style={{ color: 'var(--danger-color)', marginBottom: '1rem' }}>Something went wrong</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>{apiError}</p>
              <Button onClick={() => setApiState('idle')} variant="primary">Try Again</Button>
            </div>
          </Card>
        </div>
      </div>
    );
  }

  if (apiState === 'success' && result) {
    return (
      <div className="screening-page">
        <div className="container" style={{ maxWidth: '600px' }}>
          <Card className="result-card">
            <h2>Analysis Complete</h2>
            <p style={{ marginBottom: '2rem' }}>The model has successfully processed your inputs.</p>
            <Button onClick={() => onComplete && onComplete(result)} variant="primary" isFullWidth>View Results & SHAP Explanation</Button>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="screening-page">
      <div className="container">
        <div className="screening-header">
          <h1 className="screening-title">Risk Screening</h1>
          <p className="screening-subtitle">Complete this 4-step assessment using your health and demographic information to estimate your risk using our trained XGBoost model.</p>
        </div>

        <div className="screening-container">
          {/* Progress Indicator */}
          <div className="progress-indicator">
            <div className="progress-line"></div>
            <div className="progress-line-fill" style={{ width: `${((currentStep - 1) / 4) * 100}%` }}></div>
            {STEPS.map((stepName, idx) => {
              const stepNum = idx + 1;
              let stepClass = '';
              if (currentStep === stepNum) stepClass = 'active';
              else if (currentStep > stepNum) stepClass = 'completed';

              return (
                <div key={idx} className={`progress-step ${stepClass}`}>
                  <div className="step-circle">
                    {currentStep > stepNum ? '✓' : stepNum}
                  </div>
                  <span className="step-label">{stepName}</span>
                </div>
              );
            })}
          </div>

          <Card padding="lg">
            <div className="screening-form">
              {currentStep === 1 && (
                <div className="form-step">
                  <h2 className="step-title">Health Conditions</h2>

                  <RadioGroup
                    label="Have you ever reported having coronary heart disease (MI) or myocardial infarction?"
                    name="HeartDisease"
                    options={YES_NO_OPTIONS}
                    value={formData.HeartDisease}
                    onChange={(val) => handleChange('HeartDisease', val)}
                    error={errors.HeartDisease}
                  />

                  <RadioGroup
                    label="Have you ever been told you had a stroke?"
                    name="Stroke"
                    options={YES_NO_OPTIONS}
                    value={formData.Stroke}
                    onChange={(val) => handleChange('Stroke', val)}
                    error={errors.Stroke}
                  />

                  <Select
                    label="Have you ever been told you have diabetes?"
                    id="Diabetic"
                    options={DIABETIC_OPTIONS}
                    value={formData.Diabetic}
                    onChange={(e) => handleChange('Diabetic', e.target.value)}
                    error={errors.Diabetic}
                  />
                </div>
              )}

              {currentStep === 2 && (
                <div className="form-step">
                  <h2 className="step-title">Lifestyle</h2>

                  <RadioGroup
                    label="Have you smoked at least 100 cigarettes in your entire life?"
                    name="Smoking"
                    options={YES_NO_OPTIONS}
                    value={formData.Smoking}
                    onChange={(val) => handleChange('Smoking', val)}
                    error={errors.Smoking}
                  />

                  <RadioGroup
                    label="Are you a heavy drinker? (Adult men >14 drinks/week, Adult women >7 drinks/week)"
                    name="AlcoholDrinking"
                    options={YES_NO_OPTIONS}
                    value={formData.AlcoholDrinking}
                    onChange={(val) => handleChange('AlcoholDrinking', val)}
                    error={errors.AlcoholDrinking}
                  />

                  <RadioGroup
                    label="During the past month, did you participate in any physical activities?"
                    name="PhysicalActivity"
                    options={YES_NO_OPTIONS}
                    value={formData.PhysicalActivity}
                    onChange={(val) => handleChange('PhysicalActivity', val)}
                    error={errors.PhysicalActivity}
                  />
                </div>
              )}

              {currentStep === 3 && (
                <div className="form-step">
                  <h2 className="step-title">Physical & Mental Health</h2>

                  <Input
                    label="Body Mass Index (BMI)"
                    type="number"
                    id="BMI"
                    placeholder="e.g. 24.5"
                    helperText="Typically between 10 and 100."
                    value={formData.BMI}
                    onChange={(e) => handleChange('BMI', e.target.value)}
                    error={errors.BMI}
                    min="0"
                    max="100"
                    step="0.1"
                    inputMode="decimal"
                  />

                  <Input
                    label="Physical Health (Days)"
                    type="number"
                    id="PhysicalHealth"
                    placeholder="0 - 30"
                    helperText="For how many days during the past 30 days was your physical health not good?"
                    value={formData.PhysicalHealth}
                    onChange={(e) => handleChange('PhysicalHealth', e.target.value)}
                    error={errors.PhysicalHealth}
                    min="0"
                    max="30"
                    step="1"
                    inputMode="numeric"
                  />

                  <Input
                    label="Mental Health (Days)"
                    type="number"
                    id="MentalHealth"
                    placeholder="0 - 30"
                    helperText="For how many days during the past 30 days was your mental health not good?"
                    value={formData.MentalHealth}
                    onChange={(e) => handleChange('MentalHealth', e.target.value)}
                    error={errors.MentalHealth}
                    min="0"
                    max="30"
                    step="1"
                    inputMode="numeric"
                  />

                  <RadioGroup
                    label="Do you have serious difficulty walking or climbing stairs?"
                    name="DiffWalking"
                    options={YES_NO_OPTIONS}
                    value={formData.DiffWalking}
                    onChange={(val) => handleChange('DiffWalking', val)}
                    error={errors.DiffWalking}
                  />

                  <Input
                    label="Sleep Time (Hours)"
                    type="number"
                    id="SleepTime"
                    placeholder="0 - 24"
                    helperText="On average, how many hours of sleep do you get in a 24-hour period?"
                    value={formData.SleepTime}
                    onChange={(e) => handleChange('SleepTime', e.target.value)}
                    error={errors.SleepTime}
                    min="0"
                    max="24"
                    step="1"
                    inputMode="numeric"
                  />
                </div>
              )}

              {currentStep === 4 && (
                <div className="form-step">
                  <h2 className="step-title">Demographics & General Health</h2>

                  <RadioGroup
                    label="Biological Sex"
                    name="Sex"
                    options={[
                      { label: 'Female', value: 'Female' },
                      { label: 'Male', value: 'Male' }
                    ]}
                    value={formData.Sex}
                    onChange={(val) => handleChange('Sex', val)}
                    error={errors.Sex}
                  />

                  <Select
                    label="Age Category"
                    id="AgeCategory"
                    options={AGE_OPTIONS}
                    value={formData.AgeCategory}
                    onChange={(e) => handleChange('AgeCategory', e.target.value)}
                    error={errors.AgeCategory}
                  />

                  <Select
                    label="Race / Ethnicity"
                    id="Race"
                    options={RACE_OPTIONS}
                    value={formData.Race}
                    onChange={(e) => handleChange('Race', e.target.value)}
                    error={errors.Race}
                  />

                  <Select
                    label="General Health"
                    id="GenHealth"
                    options={GEN_HEALTH_OPTIONS}
                    value={formData.GenHealth}
                    onChange={(e) => handleChange('GenHealth', e.target.value)}
                    error={errors.GenHealth}
                    helperText="Would you say that in general your health is..."
                  />
                </div>
              )}

              {currentStep === 5 && (
                <div className="form-step">
                  <h2 className="step-title">Review Information</h2>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>Please verify that all 15 inputs are correct before running the XGBoost model analysis.</p>

                  <div className="review-section">
                    <div className="review-section-header">
                      <h3 className="review-section-title">Health Conditions</h3>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(1)}>Edit</Button>
                    </div>
                    <div className="review-grid">
                      <div className="review-item"><span className="review-label">Heart Disease</span><span className="review-value">{formData.HeartDisease}</span></div>
                      <div className="review-item"><span className="review-label">Stroke</span><span className="review-value">{formData.Stroke}</span></div>
                      <div className="review-item"><span className="review-label">Diabetic</span><span className="review-value">{formData.Diabetic}</span></div>
                    </div>
                  </div>

                  <div className="review-section">
                    <div className="review-section-header">
                      <h3 className="review-section-title">Lifestyle</h3>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(2)}>Edit</Button>
                    </div>
                    <div className="review-grid">
                      <div className="review-item"><span className="review-label">Smoking</span><span className="review-value">{formData.Smoking}</span></div>
                      <div className="review-item"><span className="review-label">Alcohol Drinking</span><span className="review-value">{formData.AlcoholDrinking}</span></div>
                      <div className="review-item"><span className="review-label">Physical Activity</span><span className="review-value">{formData.PhysicalActivity}</span></div>
                    </div>
                  </div>

                  <div className="review-section">
                    <div className="review-section-header">
                      <h3 className="review-section-title">Physical & Mental Health</h3>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(3)}>Edit</Button>
                    </div>
                    <div className="review-grid">
                      <div className="review-item"><span className="review-label">BMI</span><span className="review-value">{formData.BMI}</span></div>
                      <div className="review-item"><span className="review-label">Physical Health (Days)</span><span className="review-value">{formData.PhysicalHealth}</span></div>
                      <div className="review-item"><span className="review-label">Mental Health (Days)</span><span className="review-value">{formData.MentalHealth}</span></div>
                      <div className="review-item"><span className="review-label">Difficulty Walking</span><span className="review-value">{formData.DiffWalking}</span></div>
                      <div className="review-item"><span className="review-label">Sleep Time (Hours)</span><span className="review-value">{formData.SleepTime}</span></div>
                    </div>
                  </div>

                  <div className="review-section">
                    <div className="review-section-header">
                      <h3 className="review-section-title">Demographics & Gen. Health</h3>
                      <Button variant="ghost" size="sm" onClick={() => setCurrentStep(4)}>Edit</Button>
                    </div>
                    <div className="review-grid">
                      <div className="review-item"><span className="review-label">Biological Sex</span><span className="review-value">{formData.Sex}</span></div>
                      <div className="review-item"><span className="review-label">Age Category</span><span className="review-value">{formData.AgeCategory}</span></div>
                      <div className="review-item"><span className="review-label">Race</span><span className="review-value">{formData.Race}</span></div>
                      <div className="review-item"><span className="review-label">General Health</span><span className="review-value">{formData.GenHealth}</span></div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="form-actions">
              {currentStep > 1 ? (
                <Button variant="outline" onClick={handleBack}>Back</Button>
              ) : (
                <div></div> // Empty div for flex spacing
              )}

              {currentStep < 5 ? (
                <Button variant="primary" onClick={handleNext}>Continue</Button>
              ) : (
                <Button variant="primary" onClick={handleSubmit}>Analyze Risk</Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};
