import { getSectorById } from '../data';

const levelStyles = {
  'Critico': 'bg-red-100 text-red-800 border-red-300',
  'Alto': 'bg-orange-100 text-orange-800 border-orange-300',
  'Medio': 'bg-yellow-100 text-yellow-800 border-yellow-300',
  'Baixo': 'bg-green-100 text-green-800 border-green-300'
};

const levelIcons = {
  'Critico': '🔴',
  'Alto': '🟠',
  'Medio': '🟡',
  'Baixo': '🟢'
};

export default function ImpactBadge({ level, sectorId, showSector = true, size = 'md' }) {
  const sector = getSectorById(sectorId);
  const sizeClasses = size === 'sm'
    ? 'text-xs px-2 py-0.5'
    : 'text-sm px-3 py-1';

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border font-medium ${levelStyles[level]} ${sizeClasses}`}
    >
      <span>{levelIcons[level]}</span>
      <span>{level}</span>
      {showSector && sector && (
        <span className="text-opacity-75">para {sector.name}</span>
      )}
    </span>
  );
}
