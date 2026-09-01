import React from 'react';
import './Input.css';

export const Input = ({ label, error, helperText, id, className = '', ...props }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <input
        id={id}
        className={`input-field ${error ? 'input-error' : ''}`}
        {...props}
      />
      {error && <p className="input-error-text" role="alert">{error}</p>}
      {helperText && !error && <p className="input-helper-text">{helperText}</p>}
    </div>
  );
};

export const Select = ({ label, error, helperText, id, options = [], className = '', ...props }) => {
  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <div className="select-wrapper">
        <select
          id={id}
          className={`input-field select-field ${error ? 'input-error' : ''}`}
          {...props}
        >
          <option value="" disabled>Select an option</option>
          {options.map((opt, idx) => (
            <option key={idx} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      {error && <p className="input-error-text" role="alert">{error}</p>}
      {helperText && !error && <p className="input-helper-text">{helperText}</p>}
    </div>
  );
};
