import { describe, test, expect } from 'vitest';
import { toggleFavoriteId, isFavoriteId } from '../utils';

describe('toggleFavoriteId', () => {
  test('adds ID when not in favorites', () => {
    const favorites = [1, 2, 3];
    const result = toggleFavoriteId(favorites, 4);
    
    expect(result).toEqual([1, 2, 3, 4]);
  });

  test('removes ID when already in favorites', () => {
    const favorites = [1, 2, 3, 4];
    const result = toggleFavoriteId(favorites, 2);
    
    expect(result).toEqual([1, 3, 4]);
  });

  test('handles empty favorites array', () => {
    const result = toggleFavoriteId([], 1);
    
    expect(result).toEqual([1]);
  });

  test('handles single item removal', () => {
    const result = toggleFavoriteId([1], 1);
    
    expect(result).toEqual([]);
  });

  test('maintains order when adding', () => {
    const favorites = [1, 3, 5];
    const result = toggleFavoriteId(favorites, 2);
    
    expect(result).toEqual([1, 3, 5, 2]);
  });

  test('handles duplicate IDs gracefully', () => {
    const favorites = [1, 2, 2, 3];
    const result = toggleFavoriteId(favorites, 2);
    
    // Should remove all instances of 2
    expect(result).toEqual([1, 3]);
  });
});

describe('isFavoriteId', () => {
  test('returns true when ID is in favorites', () => {
    const favorites = [1, 2, 3];
    const result = isFavoriteId(favorites, 2);
    
    expect(result).toBe(true);
  });

  test('returns false when ID is not in favorites', () => {
    const favorites = [1, 2, 3];
    const result = isFavoriteId(favorites, 4);
    
    expect(result).toBe(false);
  });

  test('handles empty favorites array', () => {
    const result = isFavoriteId([], 1);
    
    expect(result).toBe(false);
  });

  test('handles edge case with zero', () => {
    const favorites = [0, 1, 2];
    const result = isFavoriteId(favorites, 0);
    
    expect(result).toBe(true);
  });

  test('handles negative numbers', () => {
    const favorites = [-1, 1, 2];
    const result = isFavoriteId(favorites, -1);
    
    expect(result).toBe(true);
  });
}); 