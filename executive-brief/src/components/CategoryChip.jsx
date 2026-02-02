import { useNavigate } from 'react-router-dom';
import { getNewsCountByCategory } from '../data';

export default function CategoryChip({ category, showCount = true, onClick }) {
  const navigate = useNavigate();
  const newsCount = getNewsCountByCategory(category.id);

  const handleClick = () => {
    if (onClick) {
      onClick(category);
    } else {
      navigate(`/category/${category.id}`);
    }
  };

  return (
    <button
      onClick={handleClick}
      className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-200 hover:border-blue-400 hover:shadow-md transition-all duration-200 text-left w-full"
    >
      <span className="text-2xl">{category.icon}</span>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 truncate">{category.name}</h4>
        {showCount && (
          <p className="text-sm text-gray-500">
            {newsCount} {newsCount === 1 ? 'noticia' : 'noticias'}
          </p>
        )}
      </div>
    </button>
  );
}
