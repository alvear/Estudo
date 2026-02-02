import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Globe, Flag } from 'lucide-react';
import { categories, getCategoriesByType } from '../data';
import { CategoryChip } from '../components';

export default function Categories() {
  const navigate = useNavigate();

  const internationalCategories = getCategoriesByType('internacional');
  const nationalCategories = getCategoriesByType('nacional');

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
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Todas as Categorias</h1>
        <p className="text-gray-500">{categories.length} categorias disponiveis</p>
      </div>

      {/* International */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Globe className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Internacional</h2>
          <span className="text-sm text-gray-500">({internationalCategories.length})</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {internationalCategories.map((category) => (
            <CategoryChip key={category.id} category={category} />
          ))}
        </div>
      </div>

      {/* National */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Flag className="w-5 h-5 text-green-600" />
          <h2 className="text-lg font-bold text-gray-900">Nacional</h2>
          <span className="text-sm text-gray-500">({nationalCategories.length})</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {nationalCategories.map((category) => (
            <CategoryChip key={category.id} category={category} />
          ))}
        </div>
      </div>
    </div>
  );
}
