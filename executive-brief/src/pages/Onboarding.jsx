import { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { sectors } from '../data';

export default function Onboarding() {
  const [selectedSectorId, setSelectedSectorId] = useState(null);
  const navigate = useNavigate();
  const { isAuthenticated, selectSector, selectedSector } = useApp();

  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // If already has sector, redirect to home
  if (selectedSector) {
    return <Navigate to="/" replace />;
  }

  const handleContinue = () => {
    if (selectedSectorId) {
      selectSector(selectedSectorId);
      navigate('/');
    }
  };

  const handleBack = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-4">
      <div className="max-w-2xl mx-auto py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">👋</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Bem-vindo ao Executive Brief!</h1>
          <p className="text-gray-500 text-lg">
            Para personalizar seu conteudo, selecione seu setor:
          </p>
        </div>

        {/* Sectors Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
          {sectors.map((sector) => {
            const isSelected = selectedSectorId === sector.id;
            return (
              <button
                key={sector.id}
                onClick={() => setSelectedSectorId(sector.id)}
                className={`relative flex flex-col items-center p-6 rounded-xl border-2 transition-all duration-200 ${
                  isSelected
                    ? 'bg-blue-50 border-blue-500 shadow-lg shadow-blue-500/20'
                    : 'bg-white border-gray-200 hover:border-blue-300 hover:shadow-md'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
                <span className="text-4xl mb-3">{sector.icon}</span>
                <span className={`font-medium text-center ${isSelected ? 'text-blue-700' : 'text-gray-700'}`}>
                  {sector.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-6 py-3 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Voltar
          </button>

          <button
            onClick={handleContinue}
            disabled={!selectedSectorId}
            className={`flex items-center gap-2 px-8 py-3 rounded-xl font-medium transition-all duration-200 ${
              selectedSectorId
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-600/30'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            Continuar
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Helper Text */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Voce podera alterar seu setor nas configuracoes a qualquer momento
        </p>
      </div>
    </div>
  );
}
