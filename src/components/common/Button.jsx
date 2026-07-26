import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ 
  children, 
  to, 
  onClick, 
  type = 'button', 
  variant = 'primary', // 'primary', 'secondary', 'outline'
  className = '', 
  ...props 
}) => {
  const baseClasses = 'btn';
  let variantClass = 'btn-primary';

  if (variant === 'secondary') {
    variantClass = 'btn-secondary';
  } else if (variant === 'outline') {
    variantClass = 'btn-outline';
  }

  const combinedClasses = `${baseClasses} ${variantClass} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button 
      type={type} 
      onClick={onClick} 
      className={combinedClasses} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
