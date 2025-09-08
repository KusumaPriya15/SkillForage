import React from 'react';

const Card = ({ 
  children, 
  className = '', 
  title = null, 
  subtitle = null,
  footer = null,
  hoverable = false,
  bordered = true,
  shadow = 'md'
}) => {
  const baseClasses = 'bg-white rounded-lg overflow-hidden';
  
  const borderClasses = bordered ? 'border border-gray-200' : '';
  
  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  };
  
  const hoverClasses = hoverable ? 'transition-all duration-200 hover:shadow-lg' : '';
  
  return (
    <div className={`${baseClasses} ${borderClasses} ${shadowClasses[shadow]} ${hoverClasses} ${className}`}>
      {(title || subtitle) && (
        <div className="px-6 py-4 border-b border-gray-200">
          {title && (
            typeof title === 'string' 
              ? <h3 className="text-lg font-medium text-gray-900">{title}</h3>
              : title
          )}
          {subtitle && (
            typeof subtitle === 'string'
              ? <p className="mt-1 text-sm text-gray-500">{subtitle}</p>
              : subtitle
          )}
        </div>
      )}
      
      <div className="px-6 py-4">
        {children}
      </div>
      
      {footer && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;