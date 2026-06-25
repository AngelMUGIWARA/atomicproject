import { useState, useEffect, useCallback } from 'react';
import type { Pokemon } from '../types/pokemon.types';
import { getPokemonByName } from '../services/pokeApi.service';

interface UsePokemonDetailReturn {
  pokemon: Pokemon | null;
  loading: boolean;
  error: string | null;
}

export function usePokemonDetail(name: string): UsePokemonDetailReturn {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchPokemon = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getPokemonByName(name);
      setPokemon(data as Pokemon);
    } catch {
      setError(`Pokémon "${name}" not found.`);
    } finally {
      setLoading(false);
    }
  }, [name]);

  useEffect(() => {
    fetchPokemon();
  }, [fetchPokemon]);

  return { pokemon, loading, error };
}
