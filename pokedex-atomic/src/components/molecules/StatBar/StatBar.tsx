import { useMemo } from 'react';

interface StatBarProps {
  name: string;
  value: number;
  maxValue?: number;
}

const statLabels: Record<string, string> = {
  hp: 'HP',
  attack: 'Atk',
  defense: 'Def',
  'special-attack': 'SpA',
  'special-defense': 'SpD',
  speed: 'Spd',
};

const statColors: Record<string, string> = {
  hp: 'bg-green-500',
  attack: 'bg-red-500',
  defense: 'bg-blue-500',
  'special-attack': 'bg-purple-500',
  'special-defense': 'bg-teal-500',
  speed: 'bg-yellow-500',
};

export function StatBar({ name, value, maxValue = 255 }: StatBarProps) {
  const percentage = useMemo(() => Math.min((value / maxValue) * 100, 100), [value, maxValue]);
  const label = statLabels[name] || name;
  const color = statColors[name] || 'bg-gray-500';

  return (
    <div className="flex items-center gap-2">
      <span className="w-10 text-right text-sm font-bold text-gray-400 uppercase">{label}</span>
      <span className="w-8 text-right text-sm font-mono text-white">{value}</span>
      <div className="flex-1 h-2.5 bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
