import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { queryClient } from './services/queryClient';
import ErrorBoundary from './components/ErrorBoundary';
import { FavoritesProvider } from './context/FavoritesContext';


import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <ErrorBoundary>
        <FavoritesProvider>
          <QueryClientProvider client={queryClient}>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </QueryClientProvider>
        </FavoritesProvider>
    </ErrorBoundary>
  </StrictMode>,
)
