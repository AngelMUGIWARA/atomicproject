import { PokemonDetailPanel } from '../../organisms/PokemonDetailPanel';
import type { Pokemon } from '../../../types/pokemon.types';

interface PokemonDetailTemplateProps {
  pokemon: Pokemon | null;
  loading: boolean;
  error: string | null;
}

export function PokemonDetailTemplate({ pokemon, loading, error }: PokemonDetailTemplateProps) {
  return (
    <div className="py-4">
      <PokemonDetailPanel pokemon={pokemon} loading={loading} error={error} />
    </div>
  );
}
