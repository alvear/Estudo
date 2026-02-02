import { useNavigate } from 'react-router-dom';
import { Bookmark, ArrowRight, Clock, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getNewsById, getCategoryById } from '../data';

export default function Saved() {
  const navigate = useNavigate();
  const { savedNews, toggleSaveNews } = useApp();

  const savedNewsItems = savedNews.map(id => getNewsById(id)).filter(Boolean);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-blue-100 rounded-xl">
          <Bookmark className="w-6 h-6 text-blue-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Noticias Salvas</h1>
          <p className="text-gray-500">
            {savedNewsItems.length} {savedNewsItems.length === 1 ? 'noticia salva' : 'noticias salvas'}
          </p>
        </div>
      </div>

      {/* Content */}
      {savedNewsItems.length > 0 ? (
        <div className="space-y-4">
          {savedNewsItems.map((news) => {
            const category = getCategoryById(news.category);

            return (
              <div
                key={news.id}
                className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                      <span>{category?.icon}</span>
                      <span>{category?.name}</span>
                    </div>

                    <h3
                      onClick={() => navigate(`/news/${news.id}`)}
                      className="font-bold text-gray-900 mb-2 hover:text-blue-600 cursor-pointer transition-colors line-clamp-2"
                    >
                      {news.title}
                    </h3>

                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                      {news.summary.lead}
                    </p>

                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {news.readTime} min
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => toggleSaveNews(news.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remover dos salvos"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Bookmark className="w-8 h-8 text-gray-400" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">
            Voce ainda nao salvou nenhuma noticia
          </h2>
          <p className="text-gray-500 mb-6">
            Salve noticias para ler depois clicando no icone de bookmark
          </p>
          <button
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors"
          >
            Explorar Noticias
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
