import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Calendar, Clock, TrendingUp, Star, Layers, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { news, indicators, categories, getCategoryById } from '../data';
import { ImpactBadge, IndicatorCard, CategoryChip } from '../components';

export default function Home() {
  const navigate = useNavigate();
  const { selectedSector } = useApp();

  const breakingNews = news.filter(n => n.breaking);
  const topNews = news.slice(0, 5);
  const displayCategories = categories.slice(0, 6);

  // Calculate total read time
  const totalReadTime = topNews.reduce((acc, n) => acc + n.readTime, 0);

  const today = new Date();
  const formattedDate = format(today, "EEEE, d 'de' MMMM", { locale: ptBR });
  const capitalizedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);

  return (
    <div className="space-y-6">
      {/* Header do Dia */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-600/30">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Calendar className="w-5 h-5" />
              <span className="text-lg font-medium">{capitalizedDate}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-bold">Seu Briefing do Dia</h1>
          </div>
          <div className="flex items-center gap-2 bg-white/20 rounded-lg px-4 py-2">
            <Clock className="w-5 h-5" />
            <span className="font-medium">{totalReadTime} minutos de leitura</span>
          </div>
        </div>
      </div>

      {/* Breaking News */}
      {breakingNews.length > 0 && (
        <div className="space-y-4">
          {breakingNews.map((item) => {
            const category = getCategoryById(item.category);
            const impact = item.impact[selectedSector];

            return (
              <div
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="bg-white rounded-xl border-2 border-red-400 p-5 cursor-pointer hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 bg-red-600 text-white text-xs font-bold px-3 py-1.5 rounded-full animate-pulse">
                    <span className="w-2 h-2 bg-white rounded-full"></span>
                    BREAKING
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <span>{category?.icon}</span>
                  <span>{category?.name}</span>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
                  {item.title}
                </h2>

                <p className="text-gray-600 mb-4">
                  {item.summary.lead}
                </p>

                {impact && (
                  <ImpactBadge level={impact.level} sectorId={selectedSector} />
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Indicadores */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Indicadores</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {indicators.map((indicator) => (
            <IndicatorCard key={indicator.id} indicator={indicator} />
          ))}
        </div>
      </div>

      {/* Top 5 do Dia */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Star className="w-5 h-5 text-yellow-500" />
          <h2 className="text-lg font-bold text-gray-900">Top 5 do Dia</h2>
        </div>

        <div className="space-y-4">
          {topNews.map((item, index) => {
            const category = getCategoryById(item.category);
            const impact = item.impact[selectedSector];

            return (
              <div
                key={item.id}
                onClick={() => navigate(`/news/${item.id}`)}
                className="flex gap-4 p-4 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border border-transparent hover:border-gray-200"
              >
                <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                    <span>{category?.icon}</span>
                    <span>{category?.name}</span>
                  </div>

                  <h3 className="font-bold text-gray-900 mb-1 hover:text-blue-600 transition-colors line-clamp-1">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                    {item.summary.lead}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {item.readTime} min
                      </span>
                    </div>

                    {impact && (
                      <ImpactBadge level={impact.level} sectorId={selectedSector} showSector={false} size="sm" />
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Explorar Categorias */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Layers className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-gray-900">Explorar por Categoria</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {displayCategories.map((category) => (
            <CategoryChip key={category.id} category={category} />
          ))}
        </div>

        <button
          onClick={() => navigate('/categories')}
          className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          Ver todas as categorias
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
