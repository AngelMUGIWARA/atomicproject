import { Link } from 'react-router-dom';

export function Header() {
  return (
    <header className="bg-gray-800 border-b border-gray-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <h1 className="text-2xl font-bold text-white hidden sm:block">Pokédex</h1>
        </Link>
        <p className="text-sm text-gray-400">Atomic Design</p>
      </div>
    </header>
  );
}
