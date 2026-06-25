import type { PokemonTypeName } from '../types/pokemon.types';

export function formatPokemonId(id: number): string {
  return `#${String(id).padStart(4, '0')}`;
}

export function getTypeColor(type: PokemonTypeName): string {
  const colors: Record<string, string> = {
    normal: 'bg-normal',
    fire: 'bg-fire',
    water: 'bg-water',
    electric: 'bg-electric',
    grass: 'bg-grass',
    ice: 'bg-ice',
    fighting: 'bg-fighting',
    poison: 'bg-poison',
    ground: 'bg-ground',
    flying: 'bg-flying',
    psychic: 'bg-psychic',
    bug: 'bg-bug',
    rock: 'bg-rock',
    ghost: 'bg-ghost',
    dragon: 'bg-dragon',
    dark: 'bg-dark',
    steel: 'bg-steel',
    fairy: 'bg-fairy',
  };
  return colors[type] || 'bg-gray-500';
}

export function getTypeTextColor(type: PokemonTypeName): string {
  const darkTypes: PokemonTypeName[] = ['normal', 'electric', 'ice', 'ground', 'flying', 'bug', 'rock', 'steel', 'fairy'];
  return darkTypes.includes(type) ? 'text-gray-900' : 'text-white';
}
