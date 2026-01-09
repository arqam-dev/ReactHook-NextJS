/**
 * useRef Hook
 * 
 * Creates a mutable reference that persists across renders.
 * Does NOT cause re-renders when value changes.
 * 
 * Key Points:
 * - Returns an object with .current property
 * - Value persists between renders
 * - Changing .current doesn't trigger re-render
 * - Common uses: DOM references, storing previous values, timers
 * 
 * Common Interview Questions:
 * - What's the difference between useRef and useState?
 * - When should you use useRef?
 * - How to access DOM elements with useRef?
 */

'use client';

import { useRef, useState, useEffect } from 'react';

export default function UseRefExample() {
  const [count, setCount] = useState(0);
  
  // useRef for DOM element reference
  const inputRef = useRef<HTMLInputElement>(null);
  
  // useRef for storing mutable value (doesn't cause re-render)
  const renderCountRef = useRef(0);
  const previousCountRef = useRef<number | undefined>(undefined);
  
  // useRef for timer ID
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Track render count (doesn't cause re-render)
  renderCountRef.current += 1;

  // Store previous count value
  useEffect(() => {
    previousCountRef.current = count;
  }, [count]);

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const startTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
    
    timerRef.current = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useRef Hook</h2>
      
      <div className="space-y-2">
        <h3 className="font-semibold">1. DOM Reference:</h3>
        <input
          ref={inputRef}
          type="text"
          placeholder="This input is focused on mount"
          className="px-2 py-1 border rounded"
        />
        <button
          onClick={focusInput}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Focus Input
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">2. Mutable Value (no re-render):</h3>
        <p>Render Count: {renderCountRef.current}</p>
        <p>Current Count: {count}</p>
        <p>Previous Count: {previousCountRef.current ?? 'N/A'}</p>
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Increment Count
        </button>
        <p className="text-sm text-gray-600">
          Render count increases but doesn't cause re-render
        </p>
      </div>

      <div className="space-y-2">
        <h3 className="font-semibold">3. Timer Reference:</h3>
        <div className="flex gap-2">
          <button
            onClick={startTimer}
            className="px-4 py-2 bg-purple-500 text-white rounded"
          >
            Start Timer
          </button>
          <button
            onClick={stopTimer}
            className="px-4 py-2 bg-red-500 text-white rounded"
          >
            Stop Timer
          </button>
        </div>
      </div>
    </div>
  );
}
