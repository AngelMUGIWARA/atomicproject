import { Link } from 'react-router-dom';
import { PokemonImage } from '../../atoms/PokemonImage';
import { Badge } from '../../atoms/Badge';
import { formatPokemonId } from '../../../utils/formatPokemonId';
import type { Pokemon } from '../../../types/pokemon.types';

interface PokemonCardProps {
  pokemon: Pokemon;
}

export function PokemonCard({ pokemon }: PokemonCardProps) {
  return (
    <Link
      to={`/pokemon/${pokemon.name}`}
      className="group block bg-gray-800 rounded-2xl p-4 hover:bg-gray-750 hover:ring-2 hover:ring-red-500/50 transition-all duration-200 hover:-translate-y-1"
    >
      <div className="relative bg-gray-700/50 rounded-xl p-4 mb-3 flex justify-center">
        <PokemonImage
          id={pokemon.id}
          name={pokemon.name}
          className="w-28 h-28 object-contain transition-transform duration-200 group-hover:scale-110"
        />
        <span className="absolute top-2 right-2 text-xs font-mono text-gray-500">
          {formatPokemonId(pokemon.id)}
        </span>
      </div>
      <h3 className="text-lg font-bold capitalize text-white mb-2">{pokemon.name}</h3>
      <div className="flex gap-1.5 flex-wrap">
        {pokemon.types.map((t) => (
          <Badge key={t.slot} type={t.type.name} />
        ))}
      </div>
    </Link>
  );
}
