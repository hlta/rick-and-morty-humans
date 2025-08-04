import { render, screen, waitFor } from '@testing-library/react';
import FavoritesPage from '../FavoritesPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { FavoritesProvider } from '../../context/FavoritesContext';

// Simulate initial localStorage state
const setupLocalStorage = (ids: number[]) => {
  localStorage.setItem('favoriteCharacterIds', JSON.stringify(ids));
};

const renderWithProviders = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return render(
    <FavoritesProvider>
      <QueryClientProvider client={queryClient}>
        <MemoryRouter initialEntries={['/favorites']}>
          <Routes>
            <Route path="/favorites" element={<FavoritesPage />} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    </FavoritesProvider>
  );
};

describe('FavoritesPage', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test('shows empty state if no favorites', () => {
    renderWithProviders();
    expect(screen.getByText("You haven't saved any favorites yet.")).toBeInTheDocument();
  });

  test('fetches and displays favorite characters', async () => {
    setupLocalStorage([1]);

    renderWithProviders();

    // Spinner first
    expect(screen.getByRole('status')).toBeInTheDocument();

    // Wait for data
    await waitFor(() => {
      expect(screen.getByText('Summer Smith')).toBeInTheDocument();
      // Use getAllByText since there are multiple elements with this text
      expect(screen.getAllByText('Earth (Replacement Dimension)')).toHaveLength(2);
    });
  });

  test('shows error message if character fetch fails', async () => {
    setupLocalStorage([9999]); // This ID is mocked to 404

    renderWithProviders();

    await waitFor(() => {
      expect(screen.getByText('Failed to load character with ID 9999')).toBeInTheDocument();
    });
  });
});