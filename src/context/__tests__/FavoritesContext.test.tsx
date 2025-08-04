import { renderHook, act } from '@testing-library/react';
import { FavoritesProvider } from '../FavoritesContext';
import { useFavorites } from '../../hooks/useFavorites';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <FavoritesProvider>{children}</FavoritesProvider>
);

describe('FavoritesContext', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('adds and removes favorite IDs', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    // Initially not favorite
    expect(result.current.isFavorite(1)).toBe(false);

    // Add to favorites
    act(() => {
      result.current.toggleFavorite(1);
    });
    expect(result.current.isFavorite(1)).toBe(true);
    expect(result.current.favorites).toContain(1);

    // Remove from favorites
    act(() => {
      result.current.toggleFavorite(1);
    });
    expect(result.current.isFavorite(1)).toBe(false);
  });

  test('persists favorites to localStorage', () => {
    const { result } = renderHook(() => useFavorites(), { wrapper });

    act(() => {
      result.current.toggleFavorite(42);
    });

    // Check localStorage
    const stored = localStorage.getItem('favoriteCharacterIds');
    expect(stored).toBe(JSON.stringify([42]));
  });

  test('initializes from localStorage', () => {
    localStorage.setItem('favoriteCharacterIds', JSON.stringify([7, 8]));

    const { result } = renderHook(() => useFavorites(), { wrapper });

    expect(result.current.favorites).toContain(7);
    expect(result.current.favorites).toContain(8);
    expect(result.current.isFavorite(7)).toBe(true);
  });
});