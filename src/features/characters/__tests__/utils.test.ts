import { describe, test, expect } from 'vitest';
import { filterHumanCharacters, filterFavoriteCharacters } from '../utils';
import type { Character } from '../types';

const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    species: 'Human',
    status: 'Alive',
    origin: { name: 'Earth' },
    location: { name: 'Citadel of Ricks' },
    image: 'https://example.com/rick.jpg',
    created: '2023-01-01T00:00:00.000Z',
  },
  {
    id: 2,
    name: 'Alien Guy',
    species: 'Alien',
    status: 'Alive',
    origin: { name: 'Mars' },
    location: { name: 'Mars' },
    image: 'https://example.com/alien.jpg',
    created: '2023-01-01T00:00:00.000Z',
  },
  {
    id: 3,
    name: 'Morty Smith',
    species: 'Human',
    status: 'Alive',
    origin: { name: 'Earth' },
    location: { name: 'Earth' },
    image: 'https://example.com/morty.jpg',
    created: '2023-01-01T00:00:00.000Z',
  },
];

describe('filterHumanCharacters', () => {
  test('filters out non-human characters', () => {
    const result = filterHumanCharacters(mockCharacters);
    
    expect(result).toHaveLength(2);
    expect(result[0].name).toBe('Rick Sanchez');
    expect(result[1].name).toBe('Morty Smith');
  });

  test('returns empty array when no humans present', () => {
    const aliensOnly = mockCharacters.filter(char => char.species === 'Alien');
    const result = filterHumanCharacters(aliensOnly);
    
    expect(result).toHaveLength(0);
  });

  test('returns all characters when all are humans', () => {
    const humansOnly = mockCharacters.filter(char => char.species === 'Human');
    const result = filterHumanCharacters(humansOnly);
    
    expect(result).toHaveLength(2);
    expect(result).toEqual(humansOnly);
  });

  test('handles empty array', () => {
    const result = filterHumanCharacters([]);
    
    expect(result).toHaveLength(0);
  });
});

describe('filterFavoriteCharacters', () => {
  test('filters characters to only include favorites', () => {
    const favoriteIds = [1, 3];
    const result = filterFavoriteCharacters(mockCharacters, favoriteIds);
    
    expect(result).toHaveLength(2);
    expect(result[0].id).toBe(1);
    expect(result[1].id).toBe(3);
  });

  test('returns empty array when no favorites match', () => {
    const favoriteIds = [999, 888];
    const result = filterFavoriteCharacters(mockCharacters, favoriteIds);
    
    expect(result).toHaveLength(0);
  });

  test('returns all characters when all are favorites', () => {
    const allIds = mockCharacters.map(char => char.id);
    const result = filterFavoriteCharacters(mockCharacters, allIds);
    
    expect(result).toHaveLength(3);
    expect(result).toEqual(mockCharacters);
  });

  test('handles empty favorites array', () => {
    const result = filterFavoriteCharacters(mockCharacters, []);
    
    expect(result).toHaveLength(0);
  });

  test('handles empty characters array', () => {
    const result = filterFavoriteCharacters([], [1, 2, 3]);
    
    expect(result).toHaveLength(0);
  });
}); 