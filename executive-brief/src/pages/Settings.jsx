import { useState } from 'react';
import { User, Briefcase, Heart, Mail, Bell, Check, Save } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { sectors, categories } from '../data';
import { Toast } from '../components';

export default function Settings() {
  const {
    user,
    selectedSector,
    selectSector,
    favoriteCategories,
    toggleFavoriteCategory,
    isCategoryFavorite,
    preferences,
    updatePreferences
  } = useApp();

  const [localPreferences, setLocalPreferences] = useState(preferences);
  const [toast, setToast] = useState(null);

  const handleSave = () => {
    updatePreferences(localPreferences);
    setToast({ message: 'Configuracoes salvas!', type: 'success' });
  };

  const handlePreferenceChange = (key) => {
    setLocalPreferences(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Perfil */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <User className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Perfil</h2>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{user?.name}</h3>
            <p className="text-gray-500">{user?.email}</p>
          </div>
        </div>
      </div>

      {/* Seu Setor */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <Briefcase className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Seu Setor</h2>
        </div>
        <p className="text-gray-500 text-sm mb-4">
          Selecione o setor para personalizar a analise de impacto das noticias
        </p>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {sectors.map((sector) => {
            const isSelected = selectedSector === sector.id;
            return (
              <button
                key={sector.id}
                onClick={() => selectSector(sector.id)}
                className={`relative flex flex-col items-center p-4 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-50 border-blue-500'
                    : 'bg-white border-gray-200 hover:border-blue-300'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
                <span className="text-2xl mb-2">{sector.icon}</span>
                <span className={`text-sm font-medium text-center ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                  {sector.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Temas Favoritos */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="w-5 h-5 text-red-500" />
          <h2 className="text-lg font-bold text-gray-900">Temas Favoritos</h2>
        </div>
        <p className="text-gray-500 text-sm mb-4">
          Selecione os temas que mais te interessam para prioriza-los no seu feed
        </p>

        <div className="grid grid-cols-2 gap-2">
          {categories.map((category) => {
            const isFavorite = isCategoryFavorite(category.id);
            return (
              <button
                key={category.id}
                onClick={() => toggleFavoriteCategory(category.id)}
                className={`flex items-center gap-2 p-3 rounded-lg border transition-all duration-200 ${
                  isFavorite
                    ? 'bg-red-50 border-red-300 text-red-700'
                    : 'bg-white border-gray-200 text-gray-700 hover:border-gray-300'
                }`}
              >
                {isFavorite && (
                  <Check className="w-4 h-4 text-red-500" />
                )}
                <span>{category.icon}</span>
                <span className="text-sm font-medium truncate">{category.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preferencias de Email */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Preferencias de Email</h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Briefing Diario</h3>
              <p className="text-sm text-gray-500">Receba um resumo das principais noticias toda manha</p>
            </div>
            <button
              onClick={() => handlePreferenceChange('dailyBriefing')}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                localPreferences.dailyBriefing ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  localPreferences.dailyBriefing ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Alertas Breaking News</h3>
              <p className="text-sm text-gray-500">Seja notificado sobre noticias urgentes</p>
            </div>
            <button
              onClick={() => handlePreferenceChange('breakingAlerts')}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                localPreferences.breakingAlerts ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                  localPreferences.breakingAlerts ? 'left-7' : 'left-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Notificacoes Push */}
      <div className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Notificacoes Push</h2>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-medium text-gray-900">Noticias do seu Setor</h3>
            <p className="text-sm text-gray-500">Receba notificacoes sobre noticias relevantes para seu setor</p>
          </div>
          <button
            onClick={() => handlePreferenceChange('sectorNotifications')}
            className={`relative w-12 h-6 rounded-full transition-colors ${
              localPreferences.sectorNotifications ? 'bg-blue-600' : 'bg-gray-300'
            }`}
          >
            <span
              className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${
                localPreferences.sectorNotifications ? 'left-7' : 'left-1'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-600/30"
      >
        <Save className="w-5 h-5" />
        Salvar Configuracoes
      </button>

      {/* Toast */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
