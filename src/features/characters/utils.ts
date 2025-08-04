import type { Character } from './types';

/**
 * Filters characters to only include humans
 * @param characters - Array of characters to filter
 * @returns Array containing only human characters
 */
export const filterHumanCharacters = (characters: Character[]): Character[] => {
  return characters.filter(char => char.species === 'Human');
};

/**
 * Filters characters to only include those in the favorites list
 * @param characters - Array of characters to filter
 * @param favoriteIds - Array of favorite character IDs
 * @returns Array containing only favorite characters
 */
export const filterFavoriteCharacters = (characters: Character[], favoriteIds: number[]): Character[] => {
  return characters.filter(char => favoriteIds.includes(char.id));
}; 