import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Breadcrumb = ({ customPaths, className = '' }) => {
  const location = useLocation();
  
  // Generate paths from current location if custom paths are not provided
  const generatePathsFromLocation = () => {
    const pathnames = location.pathname.split('/').filter(x => x);
    
    // Create path objects with label and url
    return pathnames.map((name, index) => {
      // Create the URL for this breadcrumb item
      const url = `/${pathnames.slice(0, index + 1).join('/')}`;
      
      // Format the name to be more readable
      const label = name
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
      
      return { label, url };
    });
  };
  
  // Use custom paths if provided, otherwise generate from location
  const paths = customPaths || generatePathsFromLocation();
  
  // Add home as the first item if paths exist
  const allPaths = paths.length > 0 ? [{ label: 'Home', url: '/' }, ...paths] : [];
  
  if (allPaths.length <= 1) return null;
  
  return (
    <nav className={`flex ${className}`} aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        {allPaths.map((path, index) => {
          const isLast = index === allPaths.length - 1;
          
          return (
            <li key={path.url} className="inline-flex items-center">
              {index > 0 && (
                <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                </svg>
              )}
              
              {isLast ? (
                <span className="ml-1 text-sm font-medium text-gray-500 md:ml-2">
                  {path.label}
                </span>
              ) : (
                <Link
                  to={path.url}
                  className="ml-1 text-sm font-medium text-blue-500 hover:text-blue-700 md:ml-2"
                >
                  {path.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;