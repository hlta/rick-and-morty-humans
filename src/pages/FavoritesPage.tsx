import { useFavorites } from '../hooks/useFavorites';
import { useCharacterById } from '../features/characters/hooks';
import CharacterProfile from '../components/CharacterProfile';
import Spinner from '../components/Spinner';
import { Link } from 'react-router-dom';

export default function FavoritesPage() {
  const { favorites } = useFavorites();

  if (favorites.length === 0) {
    return (
      <div className="text-center py-8">
        <h2 className="text-xl font-bold mb-4">Your Favorites</h2>
        <p className="text-gray-600 mb-4">You haven't saved any favorites yet.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Browse characters →
        </Link>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">Your Favorites ({favorites.length})</h2>
        <Link to="/" className="text-blue-600 hover:underline">
          ← Back to Home
        </Link>
      </div>
      <div className="space-y-6">
        {favorites.map((id) => (
          <FavoriteCharacter key={id} id={id} />
        ))}
      </div>
    </div>
  );
}

function FavoriteCharacter({ id }: { id: number }) {
  const { data, isLoading, isError } = useCharacterById(id);

  if (isLoading) return <Spinner />;
  if (isError || !data) {
    return (
      <div className="border border-red-200 bg-red-50 p-4 rounded">
        <p className="text-red-600">Failed to load character with ID {id}</p>
      </div>
    );
  }

  return <CharacterProfile character={data} />;
}