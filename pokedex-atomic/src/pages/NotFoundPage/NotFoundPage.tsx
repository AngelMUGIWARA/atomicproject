import { Link } from 'react-router-dom';
import { MainLayout } from '../../components/templates/MainLayout';

export function NotFoundPage() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-8xl mb-6">4<span className="text-red-500">0</span>4</div>
        <h2 className="text-2xl font-bold text-white mb-2">Page Not Found</h2>
        <p className="text-gray-400 mb-8">The page you're looking for doesn't exist.</p>
        <Link
          to="/"
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-colors"
        >
          Back to Pokédex
        </Link>
      </div>
    </MainLayout>
  );
}
