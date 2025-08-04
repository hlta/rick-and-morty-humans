import { render, screen, waitFor } from '@testing-library/react';
import CharacterDetailPage from '../CharacterDetailPage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { FavoritesProvider } from '../../context/FavoritesContext';

const renderWithProviders = (ui: React.ReactNode, route: string = '/character/1') => {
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
        <MemoryRouter initialEntries={[route]}>
          <Routes>
            <Route path="/character/:id" element={ui} />
          </Routes>
        </MemoryRouter>
      </QueryClientProvider>
    </FavoritesProvider>
  );
};

describe('CharacterDetailPage', () => {
  test('renders character details from API', async () => {
    renderWithProviders(<CharacterDetailPage />, '/character/1');

    await waitFor(() => {
      expect(screen.getByText('Summer Smith')).toBeInTheDocument();
      expect(screen.getByText(/Status:/)).toBeInTheDocument();
      expect(screen.getByText('Alive')).toBeInTheDocument();
      expect(screen.getByText(/Origin:/)).toBeInTheDocument();
      // Use getAllByText since there are multiple elements with this text
      expect(screen.getAllByText('Earth (Replacement Dimension)')).toHaveLength(2);
    });
  });

  test('shows spinner while loading', async () => {
    renderWithProviders(<CharacterDetailPage />, '/character/1');

    expect(screen.getByRole('status')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.queryByRole('status')).not.toBeInTheDocument();
    });
  });

  test('shows error when character not found', async () => {
    renderWithProviders(<CharacterDetailPage />, '/character/9999');

    await waitFor(() => {
      expect(
        screen.getByText('Character not found or failed to load.')
      ).toBeInTheDocument();
    }, { timeout: 5000 });
  });
});