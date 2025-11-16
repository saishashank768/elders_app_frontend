import { AlertCircle, CheckCircle, Info, XCircle, X } from 'lucide-react';
import clsx from 'clsx';
import { useEffect } from 'react';

export const Toast = ({ message, type = 'info', duration = 3000, onClose, icon: Icon }) => {
  useEffect(() => {
    if (duration > 0) {
      const timer = setTimeout(onClose, duration);
      return () => clearTimeout(timer);
    }
  }, [duration, onClose]);

  const typeStyles = {
    success: 'bg-green-50 border-green-200 text-green-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
  };

  const iconMap = {
    success: CheckCircle,
    error: XCircle,
    warning: AlertCircle,
    info: Info,
  };

  const DefaultIcon = iconMap[type];

  return (
    <div
      className={clsx(
        'flex items-start gap-3 p-4 rounded-lg border animate-slide-in',
        typeStyles[type]
      )}
      role="alert"
    >
      {Icon ? (
        <Icon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      ) : (
        <DefaultIcon className="w-5 h-5 flex-shrink-0 mt-0.5" />
      )}
      <p className="flex-1 text-sm font-medium">{message}</p>
      <button
        onClick={onClose}
        className="p-1 hover:bg-black/5 rounded transition-colors flex-shrink-0"
        aria-label="Close toast"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

export const ToastContainer = ({ toasts, removeToast }) => {
  return (
    <div className="fixed bottom-4 right-4 space-y-2 z-50 max-w-sm w-full px-4 sm:px-0">
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          {...toast}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
};

// Hook for managing toasts
export const useToast = () => {
  return {
    success: (message) => console.log('Success:', message),
    error: (message) => console.log('Error:', message),
    warning: (message) => console.log('Warning:', message),
    info: (message) => console.log('Info:', message),
  };
};

export default Toast;
