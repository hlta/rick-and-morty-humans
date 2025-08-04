import { useState, useEffect } from 'react';
import { useHumanCharacters } from '../features/characters/hooks';
import CharacterList from '../components/CharacterList';
import CharacterSkeleton from '../components/CharacterSkeleton';
import Spinner from '../components/Spinner';
import QueryError from '../components/QueryError';
import { useFavorites } from '../hooks/useFavorites';
import { useDebounce } from '../hooks/useDebounce';
import { filterFavoriteCharacters } from '../features/characters/utils';

export default function HomePage() {
  const [page, setPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const { favorites } = useFavorites();
  const debouncedSearch = useDebounce(searchInput, 400);

  // Reset to page 1 on new search
  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  const { data, isLoading, isError } = useHumanCharacters(page, debouncedSearch);

  // Filter for favorites if toggle is active
  let filteredCharacters = data?.results || [];
  if (showOnlyFavorites) {
    filteredCharacters = filterFavoriteCharacters(filteredCharacters, favorites);
  }

  return (
    <div>
      {/* Search input */}
      <input
        type="text"
        value={searchInput}
        placeholder="Search by name..."
        onChange={(e) => setSearchInput(e.target.value)}
        className="border px-3 py-2 rounded mb-4 w-full max-w-sm"
      />

      {/* Show only favorites toggle */}
      <div className="mb-4">
        <label className="inline-flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={showOnlyFavorites}
            onChange={(e) => setShowOnlyFavorites(e.target.checked)}
          />
          Show only favorites
        </label>
      </div>

      {/* Loading + Error states */}
      {isLoading && (
        <>
          <Spinner />
          {!data && <CharacterSkeleton />}
        </>
      )}
      {isError && <QueryError message="Failed to load characters." />}

      {/* Character list + pagination */}
      {!isLoading && !isError && data && (
        <>
          {filteredCharacters.length > 0 ? (
            <>
              <CharacterList characters={filteredCharacters} />

              {!showOnlyFavorites && (
                <div className="flex gap-4 mt-4">
                  <button
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={!data.info.prev}
                  >
                    Previous
                  </button>
                  <button
                    className="px-4 py-2 bg-gray-200 rounded disabled:opacity-50"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={!data.info.next}
                  >
                    Next
                  </button>
                  <span className="text-sm self-center">Page {page}</span>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-8">
              <p className="text-gray-500 text-lg">
                {searchInput 
                  ? `No human characters found matching "${searchInput}"`
                  : "No human characters found on this page"
                }
              </p>
              {searchInput && (
                <button
                  onClick={() => setSearchInput('')}
                  className="mt-2 text-blue-600 hover:underline"
                >
                  Clear search
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}