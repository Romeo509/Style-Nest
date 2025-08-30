import React from 'react';
import './Notification.css';

const Notification = ({ message, isVisible }) => {
  return (
    <div className={`notification ${isVisible ? 'show' : ''}`}>
      <div className="notification-content">
        {message}
      </div>
    </div>
  );
};

export default Notification;