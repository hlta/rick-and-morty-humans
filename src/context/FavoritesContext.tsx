import { useEffect, useState } from 'react';
import { FavoritesContext } from './FavoritesContextInstance';
import { toggleFavoriteId, isFavoriteId } from './utils';

const LOCAL_STORAGE_KEY = 'favoriteCharacterIds';

function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<number[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (stored) setFavorites(JSON.parse(stored));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => toggleFavoriteId(prev, id));
  };

  const isFavorite = (id: number) => isFavoriteId(favorites, id);

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export { FavoritesProvider };