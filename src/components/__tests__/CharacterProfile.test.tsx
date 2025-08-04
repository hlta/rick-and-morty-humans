import { render, screen } from '@testing-library/react';
import CharacterProfile from '../CharacterProfile';
import type { Character } from '../../features/characters/types';

const mockCharacter: Character = {
  id: 1,
  name: 'Rick Sanchez',
  species: 'Human',
  status: 'Alive',
  origin: { name: 'Earth' },
  location: { name: 'Citadel of Ricks' },
  image: 'https://example.com/rick.jpg',
  created: '2023-01-01T00:00:00.000Z',
};

describe('CharacterProfile', () => {
  test('renders character information', () => {
    render(<CharacterProfile character={mockCharacter} />);
    
    expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    expect(screen.getByText('Alive')).toBeInTheDocument();
    expect(screen.getByText('Earth')).toBeInTheDocument();
    expect(screen.getByText('Citadel of Ricks')).toBeInTheDocument();
  });

  test('matches snapshot', () => {
    const { container } = render(<CharacterProfile character={mockCharacter} />);
    expect(container).toMatchSnapshot();
  });
});