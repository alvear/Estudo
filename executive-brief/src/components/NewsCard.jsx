import { useNavigate } from 'react-router-dom';
import { Clock, Check } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { getCategoryById } from '../data';
import { useApp } from '../context/AppContext';
import ImpactBadge from './ImpactBadge';

export default function NewsCard({ news, showPoints = true, showImpact = true }) {
  const navigate = useNavigate();
  const { selectedSector } = useApp();
  const category = getCategoryById(news.category);
  const impact = news.impact[selectedSector];

  const handleClick = () => {
    navigate(`/news/${news.id}`);
  };

  return (
    <article
      onClick={handleClick}
      className={`bg-white rounded-xl border shadow-sm p-5 cursor-pointer transition-all duration-200 hover:shadow-md hover:border-blue-300 ${
        news.breaking ? 'border-red-300 border-2' : 'border-gray-200'
      }`}
    >
      {news.breaking && (
        <div className="flex items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded animate-pulse">
            <span className="w-2 h-2 bg-white rounded-full"></span>
            BREAKING
          </span>
        </div>
      )}

      <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <span>{category?.icon}</span>
        <span>{category?.name}</span>
      </div>

      <h3 className="text-lg font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors line-clamp-2">
        {news.title}
      </h3>

      <p className="text-gray-600 text-sm mb-3 line-clamp-2">
        {news.summary.lead}
      </p>

      {showPoints && news.summary.points.slice(0, 3).map((point, index) => (
        <div key={index} className="flex items-start gap-2 text-sm text-gray-600 mb-1">
          <Check className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
          <span className="line-clamp-1">{point}</span>
        </div>
      ))}

      <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {news.readTime} min
          </span>
          <span>
            {format(new Date(news.publishedAt), "HH:mm", { locale: ptBR })}
          </span>
        </div>

        {showImpact && impact && (
          <ImpactBadge level={impact.level} sectorId={selectedSector} showSector={false} size="sm" />
        )}
      </div>
    </article>
  );
}
