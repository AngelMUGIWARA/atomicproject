import { useState, useEffect, useCallback, useRef } from 'react';
import type { Pokemon, PokemonListItem, PokemonListResponse, PokemonTypeName } from '../types/pokemon.types';
import { getPokemonList } from '../services/pokeApi.service';

interface UsePokemonListReturn {
  pokemon: Pokemon[];
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  loadMore: () => void;
  search: (query: string) => void;
  filterByType: (type: PokemonTypeName | 'all') => void;
  searchQuery: string;
  selectedType: PokemonTypeName | 'all';
}

export function usePokemonList(): UsePokemonListReturn {
  const [allPokemon, setAllPokemon] = useState<Pokemon[]>([]);
  const [displayedPokemon, setDisplayedPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [offset, setOffset] = useState(0);
  const [hasMore, setHasMore] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<PokemonTypeName | 'all'>('all');
  const loadingRef = useRef(false);

  const fetchPokemonBatch = useCallback(async (currentOffset: number) => {
    if (loadingRef.current) return;
    loadingRef.current = true;
    setLoading(true);
    setError(null);
    try {
      const data: PokemonListResponse = await getPokemonList(currentOffset, 20);
      const pokemonDetails = await Promise.all(
        data.results.map(async (item: PokemonListItem) => {
          const res = await fetch(item.url);
          return res.json() as Promise<Pokemon>;
        })
      );
      setAllPokemon(prev => {
        const existingIds = new Set(prev.map(p => p.id));
        const newOnes = pokemonDetails.filter(p => !existingIds.has(p.id));
        return [...prev, ...newOnes];
      });
      setOffset(currentOffset + 20);
      setHasMore(data.next !== null);
    } catch {
      setError('Failed to load Pokémon. Please try again.');
    } finally {
      setLoading(false);
      loadingRef.current = false;
    }
  }, []);

  useEffect(() => {
    fetchPokemonBatch(0);
  }, [fetchPokemonBatch]);

  useEffect(() => {
    let filtered = allPokemon;

    if (selectedType !== 'all') {
      filtered = filtered.filter(p =>
        p.types.some(t => t.type.name === selectedType)
      );
    }

    if (searchQuery) {
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setDisplayedPokemon(filtered);
  }, [allPokemon, searchQuery, selectedType]);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchPokemonBatch(offset);
    }
  }, [loading, hasMore, offset, fetchPokemonBatch]);

  const search = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const filterByType = useCallback((type: PokemonTypeName | 'all') => {
    setSelectedType(type);
  }, []);

  return {
    pokemon: displayedPokemon,
    loading,
    error,
    hasMore,
    loadMore,
    search,
    filterByType,
    searchQuery,
    selectedType,
  };
}
