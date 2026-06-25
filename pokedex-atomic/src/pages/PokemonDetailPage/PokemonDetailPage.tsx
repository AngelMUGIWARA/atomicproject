import { useParams } from 'react-router-dom';
import { MainLayout } from '../../components/templates/MainLayout';
import { PokemonDetailTemplate } from '../../components/templates/PokemonDetailTemplate';
import { usePokemonDetail } from '../../hooks/usePokemonDetail';

export function PokemonDetailPage() {
  const { name } = useParams<{ name: string }>();
  const { pokemon, loading, error } = usePokemonDetail(name ?? '');

  return (
    <MainLayout>
      <PokemonDetailTemplate pokemon={pokemon} loading={loading} error={error} />
    </MainLayout>
  );
}
