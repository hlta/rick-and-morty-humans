/**
 * API Configuration
 * Uses environment variables for different environments
 */

// API Base URL - defaults to production if not specified
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://rickandmortyapi.com/api';

// API Configuration object
export const API_CONFIG = {
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 seconds
  headers: {
    'Content-Type': 'application/json',
  },
} as const;

// Environment-specific configurations
export const isDevelopment = import.meta.env.DEV;
export const isProduction = import.meta.env.PROD;
export const isTest = import.meta.env.MODE === 'test';

// API endpoints
export const API_ENDPOINTS = {
  characters: '/character',
  character: (id: number) => `/character/${id}`,
} as const; 