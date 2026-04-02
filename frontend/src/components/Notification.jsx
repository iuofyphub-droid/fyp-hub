import React, { useEffect } from 'react';
import { FiCheckCircle, FiAlertCircle, FiX } from 'react-icons/fi';
import { useNotificationStore } from '../store';

export default function Notification() {
  const { notification, clearNotification } = useNotificationStore();

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(clearNotification, 3000);
      return () => clearTimeout(timer);
    }
  }, [notification, clearNotification]);

  if (!notification) return null;

  const bgColor = notification.type === 'success' ? 'bg-green-100' : 'bg-red-100';
  const textColor = notification.type === 'success' ? 'text-green-800' : 'text-red-800';
  const borderColor = notification.type === 'success' ? 'border-green-200' : 'border-red-200';
  const Icon = notification.type === 'success' ? FiCheckCircle : FiAlertCircle;

  return (
    <div
      className={`fixed top-24 right-4 max-w-sm ${bgColor} ${textColor} ${borderColor} border rounded-lg shadow-lg p-4 flex items-start space-x-3 fade-in z-50`}
    >
      <Icon size={20} className="flex-shrink-0 mt-0.5" />
      <p className="flex-1">{notification.message}</p>
      <button onClick={clearNotification} className="flex-shrink-0">
        <FiX size={18} />
      </button>
    </div>
  );
}
