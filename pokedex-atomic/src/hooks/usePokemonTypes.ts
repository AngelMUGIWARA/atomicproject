import { useState, useEffect, useCallback } from 'react';
import type { PokemonTypeName } from '../types/pokemon.types';
import { getTypeList } from '../services/pokeApi.service';

interface UsePokemonTypesReturn {
  types: PokemonTypeName[];
  loading: boolean;
}

export function usePokemonTypes(): UsePokemonTypesReturn {
  const [types, setTypes] = useState<PokemonTypeName[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTypes = useCallback(async () => {
    try {
      const data = await getTypeList();
      const allTypes: PokemonTypeName[] = (data.results as { name: string; url: string }[])
        .map(t => t.name as PokemonTypeName)
        .filter(name => name !== ('unknown' as string) && name !== ('shadow' as string));
      setTypes(allTypes);
    } catch {
      setTypes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTypes();
  }, [fetchTypes]);

  return { types, loading };
}
