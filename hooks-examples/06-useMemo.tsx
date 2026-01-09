/**
 * useMemo Hook
 * 
 * Memoizes the result of an expensive computation.
 * Only recalculates when dependencies change.
 * 
 * Key Points:
 * - Returns memoized value
 * - Skips expensive calculations on every render
 * - Takes function and dependency array
 * - Similar to useCallback but for values, not functions
 * 
 * Common Interview Questions:
 * - When should you use useMemo?
 * - What's the difference between useMemo and useCallback?
 * - Does useMemo always improve performance?
 */

'use client';

import { useState, useMemo } from 'react';

// Expensive calculation function
function expensiveCalculation(num: number): number {
  console.log('Calculating...');
  let result = 0;
  for (let i = 0; i < 1000000000; i++) {
    result += num;
  }
  return result;
}

export default function UseMemoExample() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);

  // Without useMemo - recalculates on every render (even when count doesn't change)
  // const expensiveValue = expensiveCalculation(count);

  // With useMemo - only recalculates when count changes
  const expensiveValue = useMemo(() => {
    return expensiveCalculation(count);
  }, [count]);

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useMemo Hook</h2>
      
      <div>
        <p>Count: {count}</p>
        <button
          onClick={() => setCount(c => c + 1)}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment Count
        </button>
      </div>

      <div>
        <p>Other State: {otherState}</p>
        <button
          onClick={() => setOtherState(s => s + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Update Other State
        </button>
        <p className="text-sm text-gray-600 mt-2">
          Check console - calculation should only run when count changes, not when otherState changes
        </p>
      </div>

      <div>
        <p>Expensive Value: {expensiveValue}</p>
      </div>

      <div className="mt-4 p-4 bg-gray-100 rounded">
        <h3 className="font-semibold mb-2">Example: Filtered List</h3>
        <FilteredListExample />
      </div>
    </div>
  );
}

// Another example: Filtered list
function FilteredListExample() {
  const [searchTerm, setSearchTerm] = useState('');
  const [items] = useState(['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry']);

  // Memoized filtered list - only recalculates when searchTerm or items change
  const filteredItems = useMemo(() => {
    console.log('Filtering items...');
    return items.filter(item =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, items]);

  return (
    <div className="space-y-2">
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
        className="px-2 py-1 border rounded"
      />
      <ul>
        {filteredItems.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
