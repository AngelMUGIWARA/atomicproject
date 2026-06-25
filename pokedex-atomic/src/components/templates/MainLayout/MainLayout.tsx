import type { ReactNode } from 'react';
import { Header } from '../../organisms/Header';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <Header />
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        {children}
      </main>
      <footer className="bg-gray-800 border-t border-gray-700 py-4 text-center text-sm text-gray-500">
        Pokédex Atomic Design &copy; {new Date().getFullYear()} &mdash; Powered by PokeAPI
      </footer>
    </div>
  );
}
