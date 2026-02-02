import { useEffect } from 'react';
import { Check, X, AlertCircle, Info } from 'lucide-react';

const typeStyles = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  warning: 'bg-orange-500',
  info: 'bg-blue-500'
};

const typeIcons = {
  success: Check,
  error: X,
  warning: AlertCircle,
  info: Info
};

export default function Toast({ message, type = 'success', onClose, duration = 3000 }) {
  const Icon = typeIcons[type];

  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 animate-slide-up">
      <div className={`flex items-center gap-3 px-5 py-3 rounded-lg text-white shadow-lg ${typeStyles[type]}`}>
        <Icon className="w-5 h-5" />
        <span className="font-medium">{message}</span>
        <button
          onClick={onClose}
          className="ml-2 p-1 hover:bg-white/20 rounded transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
