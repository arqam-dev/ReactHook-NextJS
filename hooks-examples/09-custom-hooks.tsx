/**
 * Custom Hooks
 * 
 * Functions that start with "use" and can call other hooks.
 * Allow you to extract and reuse stateful logic between components.
 * 
 * Key Points:
 * - Must start with "use"
 * - Can call other hooks
 * - Share stateful logic, not state itself
 * - Each component using a custom hook has its own state
 * 
 * Common Interview Questions:
 * - What are custom hooks?
 * - How do custom hooks work?
 * - Can you share state between components with custom hooks?
 */

'use client';

import { useState, useEffect, useCallback } from 'react';

// Custom Hook 1: useCounter
function useCounter(initialValue: number = 0, step: number = 1) {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => {
    setCount(c => c + step);
  }, [step]);

  const decrement = useCallback(() => {
    setCount(c => c - step);
  }, [step]);

  const reset = useCallback(() => {
    setCount(initialValue);
  }, [initialValue]);

  return { count, increment, decrement, reset };
}

// Custom Hook 2: useLocalStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return initialValue;
    }
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, JSON.stringify(valueToStore));
      }
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
}

// Custom Hook 3: useFetch (simplified)
function useFetch<T>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Simulating API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        const response = await fetch(url);
        if (!response.ok) throw new Error('Failed to fetch');
        const result = await response.json();
        setData(result);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [url]);

  return { data, loading, error };
}

// Component using useCounter
function CounterComponent() {
  const { count, increment, decrement, reset } = useCounter(0, 1);

  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold mb-2">Counter (Custom Hook)</h3>
      <p>Count: {count}</p>
      <div className="flex gap-2 mt-2">
        <button onClick={increment} className="px-4 py-2 bg-blue-500 text-white rounded">
          +
        </button>
        <button onClick={decrement} className="px-4 py-2 bg-red-500 text-white rounded">
          -
        </button>
        <button onClick={reset} className="px-4 py-2 bg-gray-500 text-white rounded">
          Reset
        </button>
      </div>
    </div>
  );
}

// Component using useLocalStorage
function LocalStorageComponent() {
  const [name, setName] = useLocalStorage<string>('userName', 'Guest');

  return (
    <div className="p-4 border rounded">
      <h3 className="font-semibold mb-2">LocalStorage (Custom Hook)</h3>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter name"
        className="px-2 py-1 border rounded"
      />
      <p className="mt-2">Stored name: {name}</p>
      <p className="text-sm text-gray-600">
        Refresh page - value persists!
      </p>
    </div>
  );
}

// Main component
export default function CustomHooksExample() {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">Custom Hooks</h2>
      
      <div className="space-y-4">
        <CounterComponent />
        <LocalStorageComponent />
      </div>

      <div className="p-4 bg-blue-50 rounded">
        <h3 className="font-semibold mb-2">Benefits of Custom Hooks:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Reusable logic across components</li>
          <li>Cleaner component code</li>
          <li>Easy to test</li>
          <li>Follows DRY principle</li>
        </ul>
      </div>
    </div>
  );
}
