import type { Character } from '../features/characters/types';

interface Props {
  character: Character;
}

export default function CharacterProfile({ character }: Props) {
  return (
    <div className="mt-4">
      <img
        src={character.image}
        alt={character.name}
        className="w-40 h-40 rounded shadow-md mb-4"
      />
      <h2 className="text-xl font-bold">{character.name}</h2>
      <p>
        <strong>Status:</strong> {character.status}
      </p>
      <p>
        <strong>Origin:</strong> {character.origin.name}
      </p>
      <p>
        <strong>Location:</strong> {character.location.name}
      </p>
      <p>
        <strong>Created:</strong>{' '}
        {new Date(character.created).toLocaleDateString()}
      </p>
    </div>
  );
}