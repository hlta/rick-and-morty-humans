import { describe, test, expect, vi, beforeEach, afterEach } from 'vitest';
import { API_BASE_URL, API_CONFIG, API_ENDPOINTS, isDevelopment, isProduction, isTest } from '../api';

describe('API Configuration', () => {
  describe('API_BASE_URL', () => {
    test('has a valid URL format', () => {
      expect(API_BASE_URL).toMatch(/^https?:\/\/.+/);
    });

    test('defaults to Rick and Morty API', () => {
      expect(API_BASE_URL).toBe('https://rickandmortyapi.com/api');
    });
  });

  describe('API_CONFIG', () => {
    test('has correct structure', () => {
      expect(API_CONFIG).toHaveProperty('baseURL');
      expect(API_CONFIG).toHaveProperty('timeout');
      expect(API_CONFIG).toHaveProperty('headers');
    });

    test('has correct timeout value', () => {
      expect(API_CONFIG.timeout).toBe(10000);
    });

    test('has correct headers', () => {
      expect(API_CONFIG.headers).toEqual({
        'Content-Type': 'application/json',
      });
    });
  });

  describe('API_ENDPOINTS', () => {
    test('has characters endpoint', () => {
      expect(API_ENDPOINTS.characters).toBe('/character');
    });

    test('has character endpoint function', () => {
      expect(typeof API_ENDPOINTS.character).toBe('function');
      expect(API_ENDPOINTS.character(123)).toBe('/character/123');
    });
  });

  describe('Environment flags', () => {
    test('isDevelopment flag works', () => {
      expect(typeof isDevelopment).toBe('boolean');
    });

    test('isProduction flag works', () => {
      expect(typeof isProduction).toBe('boolean');
    });

    test('isTest flag works', () => {
      expect(typeof isTest).toBe('boolean');
    });
  });
}); 