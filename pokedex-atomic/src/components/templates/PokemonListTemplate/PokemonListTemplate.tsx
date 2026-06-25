import { SearchBar } from '../../molecules/SearchBar';
import { TypeFilter } from '../../molecules/TypeFilter';
import { PokemonGrid } from '../../organisms/PokemonGrid';
import type { PokemonTypeName } from '../../../types/pokemon.types';
import type { Pokemon } from '../../../types/pokemon.types';

interface PokemonListTemplateProps {
  pokemon: Pokemon[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  searchQuery: string;
  selectedType: PokemonTypeName | 'all';
  types: PokemonTypeName[];
  typesLoading: boolean;
  onSearch: (query: string) => void;
  onFilterByType: (type: PokemonTypeName | 'all') => void;
  onLoadMore: () => void;
}

export function PokemonListTemplate({
  pokemon,
  loading,
  error,
  hasMore,
  searchQuery,
  selectedType,
  types,
  typesLoading,
  onSearch,
  onFilterByType,
  onLoadMore,
}: PokemonListTemplateProps) {
  return (
    <div>
      <div className="mb-6 space-y-4">
        <SearchBar onSearch={onSearch} />
        <TypeFilter
          types={types}
          selectedType={selectedType}
          onSelectType={onFilterByType}
          loading={typesLoading}
        />
      </div>

      {searchQuery && (
        <p className="text-gray-400 mb-4">
          Showing results for "<span className="text-white">{searchQuery}</span>"
          {selectedType !== 'all' && <> | Filtered by <span className="text-white capitalize">{selectedType}</span></>}
        </p>
      )}

      <PokemonGrid
        pokemon={pokemon}
        loading={loading}
        error={error}
        hasMore={hasMore}
        onLoadMore={onLoadMore}
      />
    </div>
  );
}
