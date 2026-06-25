import { useState, useCallback } from 'react';
import { Input } from '../../atoms/Input';
import { Button } from '../../atoms/Button';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [value, setValue] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    onSearch(value);
  }, [value, onSearch]);

  const handleClear = useCallback(() => {
    setValue('');
    onSearch('');
  }, [onSearch]);

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 w-full">
      <Input
        placeholder="Search Pokémon by name..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      {value && (
        <Button type="button" variant="ghost" size="md" onClick={handleClear}>
          Clear
        </Button>
      )}
      <Button type="submit" variant="primary" size="md">
        Search
      </Button>
    </form>
  );
}
