/**
 * useCallback Hook
 * 
 * Memoizes a function so it doesn't get recreated on every render.
 * Returns the same function reference if dependencies haven't changed.
 * 
 * Key Points:
 * - Prevents unnecessary re-renders of child components
 * - Useful when passing functions as props to memoized components
 * - Takes function and dependency array
 * - Returns memoized function
 * 
 * Common Interview Questions:
 * - When should you use useCallback?
 * - What's the difference between useCallback and useMemo?
 * - Does useCallback always improve performance?
 */

'use client';

import { useState, useCallback, memo } from 'react';

// Memoized child component - only re-renders if props change
const ExpensiveChild = memo(({ onClick, count }: { 
  onClick: () => void; 
  count: number;
}) => {
  console.log('ExpensiveChild rendered');
  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={onClick} className="px-4 py-2 bg-blue-500 text-white rounded">
        Increment
      </button>
    </div>
  );
});

ExpensiveChild.displayName = 'ExpensiveChild';

export default function UseCallbackExample() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  // Without useCallback - function recreated on every render
  // This would cause ExpensiveChild to re-render even when count doesn't change
  const handleClickWithoutCallback = () => {
    setCount(c => c + 1);
  };

  // With useCallback - function only recreated when dependencies change
  // ExpensiveChild won't re-render when otherState changes
  const handleClickWithCallback = useCallback(() => {
    setCount(c => c + 1);
  }, []); // Empty deps = function never changes

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useCallback Hook</h2>
      
      <div>
        <p>Other State: {otherState}</p>
        <button
          onClick={() => setOtherState(s => s + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Update Other State
        </button>
        <p className="text-sm text-gray-600 mt-2">
          Check console - ExpensiveChild should NOT re-render when otherState changes
        </p>
      </div>

      <div>
        <h3 className="font-semibold">With useCallback:</h3>
        <ExpensiveChild 
          onClick={handleClickWithCallback} 
          count={count}
        />
      </div>

      <p className="text-sm text-gray-600">
        useCallback memoizes the function, preventing unnecessary re-renders
      </p>
    </div>
  );
}
