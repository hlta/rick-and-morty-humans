import { useParams, Link } from 'react-router-dom';
import { useCharacterById } from '../features/characters/hooks';
import CharacterProfile from '../components/CharacterProfile';
import QueryError from '../components/QueryError';
import Spinner from '../components/Spinner';

export default function CharacterDetailPage() {
  const { id } = useParams();
  const charId = Number(id);
  const { data, isLoading, isError } = useCharacterById(charId);

  if (isLoading) return <Spinner />;
  if (isError || !data) return <QueryError message="Character not found or failed to load." />;

  return (
    <div>
      <Link to="/" className="text-blue-600 hover:underline block mb-4">
        ← Back to list
      </Link>
      <CharacterProfile character={data} />
    </div>
  );
}