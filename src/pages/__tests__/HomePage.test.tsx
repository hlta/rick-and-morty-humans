import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import HomePage from '../HomePage';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { FavoritesProvider } from '../../context/FavoritesContext';

const renderWithProviders = (ui: React.ReactNode) => {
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
        <BrowserRouter>{ui}</BrowserRouter>
      </QueryClientProvider>
    </FavoritesProvider>
  );
};

describe('HomePage', () => {
  test('renders characters from API', async () => {
    renderWithProviders(<HomePage />);

    expect(screen.getByPlaceholderText(/search by name/i)).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
      expect(screen.getByText('Morty Smith')).toBeInTheDocument();
    });
  });

  test('toggles favorites and filters them', async () => {
    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    const heartButtons = screen.getAllByRole('button', { name: /🤍/ });
    fireEvent.click(heartButtons[0]); // Add Rick to favorites

    // Toggle "Show only favorites"
    fireEvent.click(screen.getByLabelText(/show only favorites/i));

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
      expect(screen.queryByText('Morty Smith')).not.toBeInTheDocument();
    });
  });

  test('shows skeleton and spinner on load', async () => {
    renderWithProviders(<HomePage />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getAllByRole('listitem').length).toBeGreaterThan(0);
  });

  test('handles search input correctly', async () => {
    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search by name/i);
    
    // Type in search input
    fireEvent.change(searchInput, { target: { value: 'Rick' } });
    
    // Wait for search results (debounced)
    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    }, { timeout: 2000 });
    
    // Verify search input has the value
    expect(searchInput).toHaveValue('Rick');
  });

  test('shows no results message for search with no matches', async () => {
    renderWithProviders(<HomePage />);

    await waitFor(() => {
      expect(screen.getByText('Rick Sanchez')).toBeInTheDocument();
    });

    const searchInput = screen.getByPlaceholderText(/search by name/i);
    
    // Search for something that doesn't exist
    fireEvent.change(searchInput, { target: { value: 'NonexistentCharacter' } });
    
    // Wait for no results message
    await waitFor(() => {
      expect(screen.getByText(/No human characters found matching "NonexistentCharacter"/)).toBeInTheDocument();
    }, { timeout: 2000 });
    
    // Should show clear search button
    expect(screen.getByText('Clear search')).toBeInTheDocument();
  });
});