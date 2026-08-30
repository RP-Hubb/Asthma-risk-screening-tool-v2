import React from 'react';
import './RadioGroup.css';

export const RadioGroup = ({ label, options, value, onChange, name, error, helperText, className = '' }) => {
  return (
    <div className={`radio-group-container ${className}`}>
      {label && <div className="input-label" id={`${name}-label`}>{label}</div>}
      <div className="radio-options" role="radiogroup" aria-labelledby={`${name}-label`}>
        {options.map((opt, idx) => {
          const isSelected = value === opt.value;
          return (
            <label 
              key={idx} 
              className={`radio-option ${isSelected ? 'selected' : ''} ${error ? 'error' : ''}`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={isSelected}
                onChange={() => onChange(opt.value)}
                className="visually-hidden"
              />
              <span className="radio-label">{opt.label}</span>
            </label>
          );
        })}
      </div>
      {error && <p className="input-error-text" role="alert">{error}</p>}
      {helperText && !error && <p className="input-helper-text">{helperText}</p>}
    </div>
  );
};
