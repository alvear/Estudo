import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import {
  ArrowLeft,
  Bookmark,
  Share2,
  Clock,
  Check,
  AlertTriangle,
  Rocket,
  ExternalLink,
  Star
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { getNewsById, getCategoryById } from '../data';
import { AudioPlayer, ImpactBadge, ShareModal, Toast } from '../components';

export default function NewsDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { selectedSector, toggleSaveNews, isNewsSaved } = useApp();
  const [showShareModal, setShowShareModal] = useState(false);
  const [toast, setToast] = useState(null);

  const news = getNewsById(id);

  if (!news) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Noticia nao encontrada</h2>
        <button
          onClick={() => navigate('/')}
          className="text-blue-600 hover:underline"
        >
          Voltar para Home
        </button>
      </div>
    );
  }

  const category = getCategoryById(news.category);
  const impact = news.impact[selectedSector];
  const isSaved = isNewsSaved(news.id);

  const handleSave = () => {
    toggleSaveNews(news.id);
    setToast({
      message: isSaved ? 'Removido dos salvos' : 'Salvo com sucesso!',
      type: isSaved ? 'info' : 'success'
    });
  };

  const handleCopyLink = () => {
    setShowShareModal(false);
    setToast({ message: 'Link copiado!', type: 'success' });
  };

  const impactColors = {
    'Critico': 'bg-red-50 border-red-200',
    'Alto': 'bg-orange-50 border-orange-200',
    'Medio': 'bg-yellow-50 border-yellow-200',
    'Baixo': 'bg-green-50 border-green-200'
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Navigation */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Voltar
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handleSave}
            className={`p-2 rounded-lg transition-colors ${
              isSaved
                ? 'bg-blue-100 text-blue-600'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => setShowShareModal(true)}
            className="p-2 bg-gray-100 text-gray-600 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
          <span className="text-lg">{category?.icon}</span>
          <span className="font-medium">{category?.name}</span>
          {news.breaking && (
            <span className="inline-flex items-center gap-1 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              BREAKING
            </span>
          )}
        </div>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
          {news.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {news.readTime} min de leitura
          </span>
          <span>
            {format(new Date(news.publishedAt), "d 'de' MMMM 'as' HH:mm", { locale: ptBR })}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {news.tags.map((tag, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Audio Player */}
      <div className="mb-6">
        <AudioPlayer audioUrl={news.audioUrl} duration={news.audioDuration} />
      </div>

      {/* Resumo Executivo */}
      <div className="bg-gray-50 rounded-xl p-5 border border-gray-200 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-lg">📌</span>
          <h2 className="text-lg font-bold text-gray-900">Resumo Executivo</h2>
        </div>

        <p className="text-gray-700 mb-4 leading-relaxed">
          {news.summary.lead}
        </p>

        <div className="space-y-2">
          {news.summary.points.map((point, index) => (
            <div key={index} className="flex items-start gap-3">
              <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
              <span className="text-gray-700">{point}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Impacto Executivo */}
      {impact && (
        <>
          <div className={`rounded-xl p-5 border mb-6 ${impactColors[impact.level]}`}>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg">💼</span>
              <h2 className="text-lg font-bold text-gray-900">Impacto Executivo</h2>
            </div>

            <div className="mb-4">
              <ImpactBadge level={impact.level} sectorId={selectedSector} />
              <div className="mt-2 text-sm text-gray-500">
                Score: {impact.score}/100
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed">
              {impact.description}
            </p>
          </div>

          {/* Acoes Sugeridas */}
          <div className="bg-blue-50 rounded-xl p-5 border border-blue-200 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Check className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold text-gray-900">Acoes Sugeridas</h2>
            </div>

            <div className="space-y-3">
              {impact.actions.map((action, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white rounded-lg p-3 border border-blue-100"
                >
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <span className="text-gray-700">{action}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Riscos e Oportunidades */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-red-50 rounded-xl p-5 border border-red-200">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-red-600" />
                <h3 className="font-bold text-gray-900">Riscos</h3>
              </div>

              <ul className="space-y-2">
                {impact.risks.map((risk, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-red-500 mt-1">•</span>
                    {risk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-green-50 rounded-xl p-5 border border-green-200">
              <div className="flex items-center gap-2 mb-4">
                <Rocket className="w-5 h-5 text-green-600" />
                <h3 className="font-bold text-gray-900">Oportunidades</h3>
              </div>

              <ul className="space-y-2">
                {impact.opportunities.map((opportunity, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <span className="text-green-500 mt-1">•</span>
                    {opportunity}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </>
      )}

      {/* Fontes */}
      <div className="bg-white rounded-xl p-5 border border-gray-200 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <ExternalLink className="w-5 h-5 text-blue-600" />
          <h2 className="text-lg font-bold text-gray-900">Fontes Originais</h2>
        </div>

        <div className="space-y-3">
          {news.sources.map((source, index) => (
            <a
              key={index}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
            >
              <div>
                <div className="font-medium text-gray-900">{source.name}</div>
                <div className="text-sm text-gray-500 capitalize">{source.type}</div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < source.reliability ? 'text-yellow-400 fill-current' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <ExternalLink className="w-4 h-4 text-gray-400" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Share Modal */}
      {showShareModal && (
        <ShareModal
          news={news}
          onClose={() => setShowShareModal(false)}
          onCopyLink={handleCopyLink}
        />
      )}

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
