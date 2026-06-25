import { PokemonCard } from '../../molecules/PokemonCard';
import { Spinner } from '../../atoms/Spinner';
import type { Pokemon } from '../../../types/pokemon.types';

interface PokemonGridProps {
  pokemon: Pokemon[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  onLoadMore: () => void;
}

export function PokemonGrid({ pokemon, loading, error, hasMore, onLoadMore }: PokemonGridProps) {
  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400 text-lg">{error}</p>
      </div>
    );
  }

  if (!loading && pokemon.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-400 text-lg">No Pokémon found.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
        {pokemon.map((p) => (
          <PokemonCard key={p.id} pokemon={p} />
        ))}
      </div>

      {loading && <Spinner />}

      {hasMore && !loading && (
        <div className="flex justify-center mt-8">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
}
