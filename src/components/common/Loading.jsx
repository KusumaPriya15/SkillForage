import React from 'react';

const Loading = ({ size = 'medium', fullScreen = false, text = 'Loading...' }) => {
  // Determine spinner size
  let spinnerSize = '';
  switch (size) {
    case 'small':
      spinnerSize = 'w-4 h-4';
      break;
    case 'large':
      spinnerSize = 'w-12 h-12';
      break;
    case 'medium':
    default:
      spinnerSize = 'w-8 h-8';
      break;
  }

  // If fullScreen is true, render a full-screen loading overlay
  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center z-50 bg-gray-900 bg-opacity-50">
        <div className="bg-white p-6 rounded-lg shadow-xl flex flex-col items-center">
          <div className={`${spinnerSize} border-4 border-blue-500 border-t-transparent rounded-full animate-spin`}></div>
          {text && <p className="mt-4 text-gray-700 font-medium">{text}</p>}
        </div>
      </div>
    );
  }

  // Regular inline loading spinner
  return (
    <div className="flex items-center justify-center">
      <div className={`${spinnerSize} border-4 border-blue-500 border-t-transparent rounded-full animate-spin`}></div>
      {text && <p className="ml-3 text-gray-700">{text}</p>}
    </div>
  );
};

export default Loading;