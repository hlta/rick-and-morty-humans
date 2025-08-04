import axios from 'axios';
import type { CharactersResponse } from './types';
import type { Character } from './types';
import { API_CONFIG, API_ENDPOINTS } from '../../config/api';

// Create axios instance with configuration
const apiClient = axios.create(API_CONFIG);

export const fetchCharacters = async (
  page: number,
  name?: string
): Promise<CharactersResponse> => {
  const params: Record<string, any> = {
    page,
    species: 'Human', // Filter for humans on server side
  };
  
  // Only include name parameter if it has a value
  if (name && name.trim()) {
    params.name = name.trim();
  }
  
  try {
    const response = await apiClient.get(API_ENDPOINTS.characters, { params });
    return response.data;
  } catch (error: any) {
    // Handle "no results found" case - this is not a real error
    if (error.response?.status === 404 && error.response?.data?.error === 'There is nothing here') {
      // Return empty results instead of throwing error
      return {
        info: {
          count: 0,
          pages: 0,
          next: null,
          prev: null,
        },
        results: [],
      };
    }
    // Re-throw other errors
    throw error;
  }
};

export const fetchCharacterById = async (id: number): Promise<Character> => {
  const response = await apiClient.get(API_ENDPOINTS.character(id));
  return response.data;
};