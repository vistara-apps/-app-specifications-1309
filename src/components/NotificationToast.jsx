import React, { useEffect } from 'react';
import { X, CheckCircle, AlertCircle } from 'lucide-react';

export function NotificationToast({ type, message, onClose, duration = 5000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'error':
        return <AlertCircle className="w-5 h-5 text-danger" />;
      default:
        return <AlertCircle className="w-5 h-5 text-base-light" />;
    }
  };

  const getBgColor = () => {
    switch (type) {
      case 'success':
        return 'bg-success/10 border-success/20';
      case 'error':
        return 'bg-danger/10 border-danger/20';
      default:
        return 'bg-base/10 border-base/20';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 animate-slide-up">
      <div className={`${getBgColor()} border rounded-lg p-4 shadow-card max-w-sm`}>
        <div className="flex items-start gap-3">
          {getIcon()}
          <div className="flex-1">
            <p className="text-sm font-medium text-text-primary">{message}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1 hover:bg-surface rounded-md transition-colors duration-150"
          >
            <X className="w-4 h-4 text-text-secondary" />
          </button>
        </div>
      </div>
    </div>
  );
}