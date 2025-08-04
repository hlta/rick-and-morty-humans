/**
 * Toggles a character ID in the favorites array
 * @param favorites - Current array of favorite IDs
 * @param id - Character ID to toggle
 * @returns New array with the ID toggled
 */
export const toggleFavoriteId = (favorites: number[], id: number): number[] => {
  return favorites.includes(id) 
    ? favorites.filter(favId => favId !== id) 
    : [...favorites, id];
};

/**
 * Checks if a character ID is in the favorites array
 * @param favorites - Array of favorite IDs
 * @param id - Character ID to check
 * @returns True if the ID is in favorites
 */
export const isFavoriteId = (favorites: number[], id: number): boolean => {
  return favorites.includes(id);
}; 