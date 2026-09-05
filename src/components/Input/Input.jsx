import React from 'react';
import './Input.css';

export const Input = ({
  label,
  error,
  helperText,
  id,
  className = '',
  type,
  min,
  onKeyDown,
  onPaste,
  onChange,
  ...props
}) => {
  const isPositiveNumberInput = type === 'number' && (min === undefined || Number(min) >= 0);

  const handleKeyDown = (e) => {
    if (isPositiveNumberInput) {
      // Disallow negative sign '-', '+', 'e', 'E'
      if (
        e.key === '-' ||
        e.key === 'Minus' ||
        e.code === 'NumpadSubtract' ||
        e.key === '+' ||
        e.code === 'NumpadAdd' ||
        e.key === 'e' ||
        e.key === 'E'
      ) {
        e.preventDefault();
        return;
      }
    }
    if (onKeyDown) {
      onKeyDown(e);
    }
  };

  const handlePaste = (e) => {
    if (isPositiveNumberInput) {
      const text = (e.clipboardData || window.clipboardData)?.getData('text') || '';
      if (text.includes('-') || text.includes('+') || /[eE]/.test(text)) {
        e.preventDefault();
        const sanitized = text.replace(/[-+eE]/g, '');
        if (sanitized && !isNaN(sanitized) && onChange) {
          onChange({
            ...e,
            target: {
              ...e.target,
              id: id || props.name,
              name: props.name || id,
              value: sanitized
            }
          });
        }
        return;
      }
    }
    if (onPaste) {
      onPaste(e);
    }
  };

  const handleChange = (e) => {
    if (isPositiveNumberInput && typeof e.target.value === 'string') {
      if (e.target.value.includes('-') || e.target.value.includes('+') || /[eE]/.test(e.target.value)) {
        e.target.value = e.target.value.replace(/[-+eE]/g, '');
      }
    }
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div className={`input-group ${className}`}>
      {label && <label htmlFor={id} className="input-label">{label}</label>}
      <input
        id={id}
        type={type}
        min={isPositiveNumberInput && min === undefined ? '0' : min}
        className={`input-field ${error ? 'input-error' : ''}`}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        onChange={handleChange}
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
