import { MainLayout } from '../../components/templates/MainLayout';
import { PokemonListTemplate } from '../../components/templates/PokemonListTemplate';
import { usePokemonList } from '../../hooks/usePokemonList';
import { usePokemonTypes } from '../../hooks/usePokemonTypes';

export function HomePage() {
  const {
    pokemon,
    loading,
    error,
    hasMore,
    searchQuery,
    selectedType,
    search,
    filterByType,
    loadMore,
  } = usePokemonList();

  const { types, loading: typesLoading } = usePokemonTypes();

  return (
    <MainLayout>
      <PokemonListTemplate
        pokemon={pokemon}
        loading={loading}
        error={error}
        hasMore={hasMore}
        searchQuery={searchQuery}
        selectedType={selectedType}
        types={types}
        typesLoading={typesLoading}
        onSearch={search}
        onFilterByType={filterByType}
        onLoadMore={loadMore}
      />
    </MainLayout>
  );
}
