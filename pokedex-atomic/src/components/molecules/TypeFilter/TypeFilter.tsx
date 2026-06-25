import type { PokemonTypeName } from '../../../types/pokemon.types';
import { getTypeColor, getTypeTextColor } from '../../../utils/formatPokemonId';

interface TypeFilterProps {
  types: PokemonTypeName[];
  selectedType: PokemonTypeName | 'all';
  onSelectType: (type: PokemonTypeName | 'all') => void;
  loading?: boolean;
}

export function TypeFilter({ types, selectedType, onSelectType, loading }: TypeFilterProps) {
  if (loading) {
    return <div className="h-8 bg-gray-800 rounded-lg animate-pulse" />;
  }

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelectType('all')}
        className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize transition-all ${
          selectedType === 'all'
            ? 'bg-red-600 text-white'
            : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
        }`}
      >
        All
      </button>
      {types.map((type) => (
        <button
          key={type}
          onClick={() => onSelectType(type)}
          className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize transition-all ${
            selectedType === type
              ? `${getTypeColor(type)} ${getTypeTextColor(type)}`
              : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
          }`}
        >
          {type}
        </button>
      ))}
    </div>
  );
}
