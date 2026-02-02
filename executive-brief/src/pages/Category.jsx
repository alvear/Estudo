import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, RefreshCw } from 'lucide-react';
import { getCategoryById, getNewsByCategory, categories } from '../data';
import { NewsCard, CategoryChip } from '../components';

export default function Category() {
  const { id } = useParams();
  const navigate = useNavigate();

  const category = getCategoryById(id);
  const categoryNews = getNewsByCategory(id);
  const otherCategories = categories.filter(c => c.id !== id).slice(0, 6);

  if (!category) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Categoria nao encontrada</h2>
        <button
          onClick={() => navigate('/')}
          className="text-blue-600 hover:underline"
        >
          Voltar para Home
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Navigation */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Voltar
      </button>

      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6 shadow-sm">
        <div className="flex items-center gap-4">
          <span className="text-5xl">{category.icon}</span>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{category.name}</h1>
            <p className="text-gray-500">{category.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-4 text-sm text-gray-500">
          <span>{categoryNews.length} {categoryNews.length === 1 ? 'noticia' : 'noticias'}</span>
          <span className="flex items-center gap-1">
            <RefreshCw className="w-4 h-4" />
            Atualizado ha 2 horas
          </span>
        </div>
      </div>

      {/* News List */}
      {categoryNews.length > 0 ? (
        <div className="space-y-4 mb-8">
          {categoryNews.map((item) => (
            <NewsCard key={item.id} news={item} showPoints={true} />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center mb-8">
          <p className="text-gray-500">Nenhuma noticia nesta categoria no momento.</p>
        </div>
      )}

      {/* Other Categories */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Outras Categorias</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {otherCategories.map((cat) => (
            <CategoryChip key={cat.id} category={cat} />
          ))}
        </div>
      </div>
    </div>
  );
}
