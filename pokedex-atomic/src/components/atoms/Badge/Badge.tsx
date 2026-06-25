import type { PokemonTypeName } from '../../../types/pokemon.types';
import { getTypeColor, getTypeTextColor } from '../../../utils/formatPokemonId';

interface BadgeProps {
  type: PokemonTypeName;
}

export function Badge({ type }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold capitalize ${getTypeColor(type)} ${getTypeTextColor(type)}`}
    >
      {type}
    </span>
  );
}
