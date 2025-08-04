import { render, screen } from '@testing-library/react';
import CharacterList from '../CharacterList';
import type { Character } from '../../features/characters/types';
import { FavoritesProvider } from '../../context/FavoritesContext';
import { BrowserRouter } from 'react-router-dom';

const mockCharacters: Character[] = [
  {
    id: 1,
    name: 'Rick Sanchez',
    species: 'Human',
    status: 'Alive',
    origin: { name: 'Earth-137' },
    location: { name: 'Citadel of Ricks' },
    image: 'https://example.com/rick1.jpg',
    created: '2023-01-01T00:00:00.000Z',
  },
  {
    id: 2,
    name: 'Rick Sanchez',
    species: 'Human',
    status: 'Alive',
    origin: { name: 'Earth-616' },
    location: { name: 'Earth' },
    image: 'https://example.com/rick2.jpg',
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

const renderWithProviders = (ui: React.ReactNode) => {
  return render(
    <BrowserRouter>
      <FavoritesProvider>{ui}</FavoritesProvider>
    </BrowserRouter>
  );
};

describe('CharacterList', () => {
  test('renders list of characters', () => {
    renderWithProviders(<CharacterList characters={mockCharacters} />);
    
    // Should find multiple Rick Sanchez characters
    const rickElements = screen.getAllByText('Rick Sanchez');
    expect(rickElements).toHaveLength(2);
    
    expect(screen.getByText('Morty Smith')).toBeInTheDocument();
  });

  test('handles duplicate names correctly', () => {
    renderWithProviders(<CharacterList characters={mockCharacters} />);
    
    // Should render both Rick Sanchez characters (different IDs)
    const rickLinks = screen.getAllByText('Rick Sanchez');
    expect(rickLinks).toHaveLength(2);
    
    // Each should have a unique href
    expect(rickLinks[0]).toHaveAttribute('href', '/character/1');
    expect(rickLinks[1]).toHaveAttribute('href', '/character/2');
  });
}); 