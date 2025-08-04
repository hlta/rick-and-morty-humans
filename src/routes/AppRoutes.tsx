import { Routes, Route } from 'react-router-dom';
import HomePage from '../pages/HomePage';
import CharacterDetailPage from '../pages/CharacterDetailPage';
import FavoritesPage from '../pages/FavoritesPage';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/character/:id" element={<CharacterDetailPage />} />
      <Route path="/favorites" element={<FavoritesPage />} />
    </Routes>
  );
}