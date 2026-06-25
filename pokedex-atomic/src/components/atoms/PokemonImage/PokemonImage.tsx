import { useState } from 'react';
import { getPokemonImage } from '../../../utils/getPokemonImage';

interface PokemonImageProps {
  id: number;
  name: string;
  className?: string;
}

export function PokemonImage({ id, name, className = '' }: PokemonImageProps) {
  const [error, setError] = useState(false);

  return (
    <img
      src={error ? getPokemonImage(id, false) : getPokemonImage(id, true)}
      alt={name}
      className={className}
      loading="lazy"
      onError={() => setError(true)}
    />
  );
}
