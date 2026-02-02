import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function IndicatorCard({ indicator }) {
  const changeColors = {
    up: 'text-green-600',
    down: 'text-red-600',
    neutral: 'text-gray-500'
  };

  const ChangeIcon = indicator.changeType === 'up'
    ? TrendingUp
    : indicator.changeType === 'down'
    ? TrendingDown
    : Minus;

  const formatChange = (change, type) => {
    if (type === 'neutral') return '-';
    const sign = change >= 0 ? '+' : '';
    return `${sign}${change.toFixed(2)}%`;
  };

  return (
    <div className="flex flex-col">
      <span className="text-sm text-gray-500 mb-1">{indicator.name}</span>
      <span className="text-lg font-bold text-gray-900">{indicator.value}</span>
      <div className={`flex items-center gap-1 text-sm ${changeColors[indicator.changeType]}`}>
        <ChangeIcon className="w-4 h-4" />
        <span>{formatChange(indicator.change, indicator.changeType)}</span>
      </div>
    </div>
  );
}
