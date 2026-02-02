import { X, Link2, Mail, MessageCircle, Linkedin, Twitter } from 'lucide-react';

export default function ShareModal({ news, onClose, onCopyLink }) {
  const shareOptions = [
    {
      name: 'Copiar Link',
      icon: Link2,
      action: () => {
        navigator.clipboard.writeText(window.location.href);
        onCopyLink();
      },
      color: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    },
    {
      name: 'Email',
      icon: Mail,
      action: () => {
        window.open(`mailto:?subject=${encodeURIComponent(news.title)}&body=${encodeURIComponent(news.summary.lead)}`);
      },
      color: 'bg-blue-100 text-blue-700 hover:bg-blue-200'
    },
    {
      name: 'WhatsApp',
      icon: MessageCircle,
      action: () => {
        window.open(`https://wa.me/?text=${encodeURIComponent(news.title + ' - ' + window.location.href)}`);
      },
      color: 'bg-green-100 text-green-700 hover:bg-green-200'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      action: () => {
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(window.location.href)}`);
      },
      color: 'bg-blue-100 text-blue-700 hover:bg-blue-200'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      action: () => {
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(news.title)}&url=${encodeURIComponent(window.location.href)}`);
      },
      color: 'bg-sky-100 text-sky-700 hover:bg-sky-200'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50" onClick={onClose}>
      <div
        className="bg-white rounded-xl shadow-xl w-full max-w-sm overflow-hidden animate-scale-in"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="font-bold text-lg">Compartilhar</h3>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4">
          <p className="text-sm text-gray-600 mb-4 line-clamp-2">{news.title}</p>

          <div className="grid grid-cols-2 gap-3">
            {shareOptions.map((option) => (
              <button
                key={option.name}
                onClick={option.action}
                className={`flex items-center gap-2 p-3 rounded-lg transition-colors ${option.color}`}
              >
                <option.icon className="w-5 h-5" />
                <span className="font-medium">{option.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
