import AppRoutes from './routes/AppRoutes';
import './App.css';

import { Link, useLocation } from 'react-router-dom';

function App() {
  const location = useLocation();
  const isFavoritesPage = location.pathname === '/favorites';

  return (
    <main className="min-h-screen p-4 bg-gray-50">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Rick and Morty - Humans</h1>
        {!isFavoritesPage && (
          <Link to="/favorites" className="text-blue-600 hover:underline">
            View Favorites →
          </Link>
        )}
      </div>
      <AppRoutes />
    </main>
  );
}

export default App;
