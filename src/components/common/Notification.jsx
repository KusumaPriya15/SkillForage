import React from 'react';
import { useNotification } from '../../context/NotificationContext';

const Notification = () => {
  const { notifications, removeNotification } = useNotification();

  if (notifications.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 w-80">
      {notifications.map((notification) => {
        // Determine background color based on notification type
        let bgColor = '';
        let iconComponent = null;

        switch (notification.type) {
          case 'success':
            bgColor = 'bg-green-500';
            iconComponent = (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            );
            break;
          case 'error':
            bgColor = 'bg-red-500';
            iconComponent = (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            );
            break;
          case 'warning':
            bgColor = 'bg-yellow-500';
            iconComponent = (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            );
            break;
          case 'info':
          default:
            bgColor = 'bg-blue-500';
            iconComponent = (
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            );
            break;
        }

        return (
          <div 
            key={notification.id} 
            className={`${bgColor} text-white rounded-lg shadow-lg overflow-hidden transition-all duration-300 ease-in-out transform translate-x-0 opacity-100`}
          >
            <div className="flex items-center p-4">
              <div className="flex-shrink-0">
                {iconComponent}
              </div>
              <div className="ml-3 flex-grow">
                <p className="text-sm font-medium">{notification.message}</p>
              </div>
              <div className="ml-4 flex-shrink-0 flex">
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="inline-flex text-white focus:outline-none focus:text-gray-200"
                >
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>
            {/* Progress bar for auto-dismiss */}
            <div className="h-1 w-full bg-white bg-opacity-20">
              <div 
                className="h-full bg-white animate-shrink" 
                style={{ 
                  animationDuration: `${notification.duration}ms`,
                  width: '100%'
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Notification;