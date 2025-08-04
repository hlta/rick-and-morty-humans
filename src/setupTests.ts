import '@testing-library/jest-dom/vitest';
import { server } from './tests/server';

// Establish API mocking before all tests.
beforeAll(() => server.listen());

// Reset handlers after each test to avoid test bleed
afterEach(() => server.resetHandlers());

// Clean up after tests
afterAll(() => server.close());