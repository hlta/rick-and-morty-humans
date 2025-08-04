import type { Character } from '../features/characters/types';
import { Link } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';

interface Props {
  characters: Character[];
}

export default function CharacterList({ characters }: Props) {
  const { toggleFavorite, isFavorite } = useFavorites();

  if (characters.length === 0) {
    return <p>No human characters found.</p>;
  }

  return (
    <ul className="space-y-2">
      {characters.map((char) => (
        <li key={char.id} className="flex items-center justify-between">
          <Link
            to={`/character/${char.id}`}
            className="text-blue-600 hover:underline"
          >
            {char.name}
          </Link>
          <button
            onClick={() => toggleFavorite(char.id)}
            className="text-xl"
            title={isFavorite(char.id) ? 'Remove from favorites' : 'Add to favorites'}
          >
            {isFavorite(char.id) ? '❤️' : '🤍'}
          </button>
        </li>
      ))}
    </ul>
  );
}