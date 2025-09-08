import { createContext, useContext, useState } from 'react';

// Create context
const NotificationContext = createContext();
export const useNotification = () => useContext(NotificationContext);

// Single notification component (renamed to avoid clash with window.Notification)
const NotificationItem = ({ message, type }) => {
  const baseStyles = "px-4 py-2 rounded shadow mb-2 text-white";
  const typeStyles = {
    info: "bg-blue-500",
    success: "bg-green-500",
    warning: "bg-yellow-500 text-black",
    error: "bg-red-500"
  };

  return (
    <div className={`${baseStyles} ${typeStyles[type] || typeStyles.info}`}>
      {message}
    </div>
  );
};

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([]);

  // Add a new notification
  const addNotification = (message, type = 'info', duration = 5000) => {
    const id = Date.now();
    const newNotification = { id, message, type, duration };
    
    setNotifications(prev => [...prev, newNotification]);
    
    // Auto-remove after duration
    if (duration > 0) {
      setTimeout(() => removeNotification(id), duration);
    }
    
    return id;
  };

  // Remove by id
  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  // Clear all
  const clearNotifications = () => setNotifications([]);

  // Shorthand helpers
  const success = (msg, dur) => addNotification(msg, 'success', dur);
  const error = (msg, dur) => addNotification(msg, 'error', dur);
  const warning = (msg, dur) => addNotification(msg, 'warning', dur);
  const info = (msg, dur) => addNotification(msg, 'info', dur);

  return (
    <NotificationContext.Provider 
      value={{
        notifications,
        addNotification,
        removeNotification,
        clearNotifications,
        success,
        error,
        warning,
        info
      }}
    >
      {children}

      {/* Notification container */}
      <div className="fixed top-4 right-4 z-50 w-80">
        {notifications.map(n => (
          <NotificationItem key={n.id} message={n.message} type={n.type} />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};

export default NotificationProvider;
