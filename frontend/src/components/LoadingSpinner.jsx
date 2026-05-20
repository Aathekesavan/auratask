import React from 'react';

const LoadingSpinner = ({ size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-6 h-6 border-2',
    medium: 'w-12 h-12 border-3',
    large: 'w-16 h-16 border-4',
  };

  const spinnerStyle = {
    width: size === 'small' ? '24px' : size === 'large' ? '64px' : '48px',
    height: size === 'small' ? '24px' : size === 'large' ? '64px' : '48px',
    border: '3px solid transparent',
    borderTopColor: 'var(--color-neon-blue)',
    borderBottomColor: 'var(--color-neon-purple)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '2rem' }}>
      <div style={spinnerStyle}></div>
    </div>
  );
};

export default LoadingSpinner;
