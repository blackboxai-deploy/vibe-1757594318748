import { useState } from 'react';

export function useLocalStorage<T>(
  key: string,
  initialValue: T
): [T, (value: T | ((val: T) => T)) => void] {
  // Get from local storage then parse stored json or return initialValue
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // Return a wrapped version of useState's setter function that persists the new value to localStorage
  const setValue = (value: T | ((val: T) => T)) => {
    try {
      // Allow value to be a function so we have the same API as useState
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      // Save state
      setStoredValue(valueToStore);
      
      // Save to local storage
      if (typeof window !== "undefined") {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
}

// Hook for managing dashboard settings specifically
export function useDashboardSettings() {
  const defaultSettings = {
    theme: 'light' as 'light' | 'dark' | 'system',
    layout: 'comfortable' as 'compact' | 'comfortable' | 'spacious',
    visibleMetrics: [] as string[],
    widgetOrder: [] as string[],
    chartColors: {
      primary: '#3b82f6',
      secondary: '#64748b',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444'
    },
    refreshInterval: 30,
    showTrends: true,
    showTargets: true
  };

  return useLocalStorage('dashboard-settings', defaultSettings);
}

// Hook for managing filter preferences
export function useFilterSettings() {
  const defaultFilters = {
    dateRange: {
      start: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      end: new Date().toISOString().split('T')[0]
    },
    projects: [] as string[],
    categories: [] as ('code-quality' | 'testing' | 'performance' | 'security' | 'maintainability' | 'reliability')[],
    severities: [] as ('low' | 'medium' | 'high' | 'critical')[],
    quickFilter: undefined as 'last7days' | 'lastMonth' | 'lastQuarter' | 'custom' | undefined
  };

  return useLocalStorage('dashboard-filters', defaultFilters);
}