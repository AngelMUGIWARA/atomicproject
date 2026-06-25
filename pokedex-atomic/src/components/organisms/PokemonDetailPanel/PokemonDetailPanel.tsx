import { Link } from 'react-router-dom';
import { PokemonImage } from '../../atoms/PokemonImage';
import { Badge } from '../../atoms/Badge';
import { StatBar } from '../../molecules/StatBar';
import { Spinner } from '../../atoms/Spinner';
import { formatPokemonId } from '../../../utils/formatPokemonId';
import type { Pokemon } from '../../../types/pokemon.types';

interface PokemonDetailPanelProps {
  pokemon: Pokemon | null;
  loading: boolean;
  error: string | null;
}

export function PokemonDetailPanel({ pokemon, loading, error }: PokemonDetailPanelProps) {
  if (loading) return <Spinner />;

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-400 text-lg mb-4">{error}</p>
        <Link to="/" className="text-red-400 hover:text-red-300 underline">
          Back to Pokédex
        </Link>
      </div>
    );
  }

  if (!pokemon) return null;

  const mainType = pokemon.types[0]?.type.name || 'normal';

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Back to Pokédex
      </Link>

      <div className="bg-gray-800 rounded-3xl p-6 md:p-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex flex-col items-center">
            <div className={`w-full rounded-2xl p-8 flex justify-center bg-${mainType}/10`}>
              <PokemonImage
                id={pokemon.id}
                name={pokemon.name}
                className="w-56 h-56 object-contain"
              />
            </div>
            <span className="mt-4 text-lg font-mono text-gray-500">
              {formatPokemonId(pokemon.id)}
            </span>
          </div>

          <div>
            <h1 className="text-3xl md:text-4xl font-bold capitalize text-white mb-4">
              {pokemon.name}
            </h1>

            <div className="flex gap-2 mb-6">
              {pokemon.types.map((t) => (
                <Badge key={t.slot} type={t.type.name} />
              ))}
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-700/50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-400 uppercase">Height</p>
                <p className="text-lg font-bold text-white">{(pokemon.height / 10).toFixed(1)} m</p>
              </div>
              <div className="bg-gray-700/50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-400 uppercase">Weight</p>
                <p className="text-lg font-bold text-white">{(pokemon.weight / 10).toFixed(1)} kg</p>
              </div>
              <div className="bg-gray-700/50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-400 uppercase">Base Exp</p>
                <p className="text-lg font-bold text-white">{pokemon.base_experience ?? '—'}</p>
              </div>
            </div>

            <div className="mb-6">
              <h2 className="text-lg font-bold text-white mb-3">Abilities</h2>
              <div className="flex flex-wrap gap-2">
                {pokemon.abilities.map((a) => (
                  <span
                    key={a.ability.name}
                    className={`px-3 py-1 rounded-full text-sm font-medium capitalize ${
                      a.is_hidden
                        ? 'bg-purple-900/50 text-purple-300 border border-purple-700'
                        : 'bg-gray-700 text-gray-300'
                    }`}
                  >
                    {a.ability.name.replace('-', ' ')}
                    {a.is_hidden && <span className="text-xs ml-1">(Hidden)</span>}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-lg font-bold text-white mb-3">Base Stats</h2>
              <div className="space-y-2">
                {pokemon.stats.map((s) => (
                  <StatBar key={s.stat.name} name={s.stat.name} value={s.base_stat} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
