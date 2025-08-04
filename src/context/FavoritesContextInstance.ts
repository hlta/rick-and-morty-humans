import { createContext } from 'react';
import type { FavoritesContextType } from './FavoritesContextTypes';

export const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined); 