/**
 * useEffect Hook
 * 
 * Handles side effects in functional components (API calls, subscriptions, DOM manipulation).
 * Replaces componentDidMount, componentDidUpdate, and componentWillUnmount from class components.
 * 
 * Key Points:
 * - Runs after render
 * - Can have dependencies array to control when it runs
 * - Cleanup function for subscriptions/timers
 * - Empty dependency array = runs only on mount
 * - No dependency array = runs on every render
 * 
 * Common Interview Questions:
 * - When does useEffect run?
 * - What is the cleanup function?
 * - How to prevent infinite loops?
 * - Difference between useEffect and useLayoutEffect?
 */

'use client';

import { useEffect, useState } from 'react';

export default function UseEffectExample() {
  const [count, setCount] = useState(0);
  const [data, setData] = useState<string>('');

  // Effect with no dependencies - runs on every render (usually avoid this)
  useEffect(() => {
    console.log('Component rendered');
  });

  // Effect with empty dependency array - runs only once on mount
  useEffect(() => {
    console.log('Component mounted');
    
    // Cleanup function - runs on unmount
    return () => {
      console.log('Component unmounted');
    };
  }, []);

  // Effect with dependencies - runs when count changes
  useEffect(() => {
    console.log(`Count changed to: ${count}`);
    
    // Example: Fetch data when count changes
    const fetchData = async () => {
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 100));
      setData(`Data for count: ${count}`);
    };
    
    fetchData();
  }, [count]);

  // Effect with cleanup (subscription example)
  useEffect(() => {
    const interval = setInterval(() => {
      console.log('Interval tick');
    }, 1000);

    // Cleanup: clear interval on unmount or when dependencies change
    return () => {
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useEffect Hook</h2>
      
      <div>
        <p>Count: {count}</p>
        <button 
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment
        </button>
      </div>

      <div>
        <p>Data: {data || 'Loading...'}</p>
      </div>

      <p className="text-sm text-gray-600">
        Check console to see effect logs
      </p>
    </div>
  );
}
