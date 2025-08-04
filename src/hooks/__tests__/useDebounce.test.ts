import { renderHook, act } from '@testing-library/react';
import { describe, test, expect, vi } from 'vitest';
import { useDebounce } from '../useDebounce';

describe('useDebounce', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  test('returns initial value immediately', () => {
    const { result } = renderHook(() => useDebounce('initial', 500));
    
    expect(result.current).toBe('initial');
  });

  test('debounces value changes', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 500 } }
    );

    // Change value
    rerender({ value: 'changed', delay: 500 });
    
    // Value should still be initial before delay
    expect(result.current).toBe('initial');
    
    // Fast forward time
    act(() => {
      vi.advanceTimersByTime(500);
    });
    
    // Now value should be updated
    expect(result.current).toBe('changed');
  });

  test('cancels previous timeout on new value', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 500 } }
    );

    // Change value multiple times quickly
    rerender({ value: 'first', delay: 500 });
    rerender({ value: 'second', delay: 500 });
    rerender({ value: 'final', delay: 500 });
    
    // Should still be initial
    expect(result.current).toBe('initial');
    
    // Fast forward time
    act(() => {
      vi.advanceTimersByTime(500);
    });
    
    // Should be the final value, not intermediate ones
    expect(result.current).toBe('final');
  });

  test('works with different delay values', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 'initial', delay: 1000 } }
    );

    rerender({ value: 'changed', delay: 1000 });
    
    // Should not change before delay
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current).toBe('initial');
    
    // Should change after delay
    act(() => {
      vi.advanceTimersByTime(500);
    });
    expect(result.current).toBe('changed');
  });

  test('works with numbers', () => {
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: 0, delay: 300 } }
    );

    rerender({ value: 42, delay: 300 });
    
    expect(result.current).toBe(0);
    
    act(() => {
      vi.advanceTimersByTime(300);
    });
    
    expect(result.current).toBe(42);
  });

  test('works with objects', () => {
    const initialObj = { name: 'initial' };
    const changedObj = { name: 'changed' };
    
    const { result, rerender } = renderHook(
      ({ value, delay }) => useDebounce(value, delay),
      { initialProps: { value: initialObj, delay: 200 } }
    );

    rerender({ value: changedObj, delay: 200 });
    
    expect(result.current).toBe(initialObj);
    
    act(() => {
      vi.advanceTimersByTime(200);
    });
    
    expect(result.current).toBe(changedObj);
  });
}); 