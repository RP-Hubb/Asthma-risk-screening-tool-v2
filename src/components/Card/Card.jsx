import React from 'react';
import './Card.css';

export const Card = ({ children, className = '', hoverable = false, padding = 'md' }) => {
  const hoverClass = hoverable ? 'card-hoverable' : '';
  const paddingClass = `card-padding-${padding}`;
  
  return (
    <div className={`card ${hoverClass} ${paddingClass} ${className}`.trim()}>
      {children}
    </div>
  );
};
