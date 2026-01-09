/**
 * useState Hook
 * 
 * The most fundamental React hook. Used to add state to functional components.
 * 
 * Key Points:
 * - Returns an array with [state, setState]
 * - State updates trigger re-renders
 * - Can accept initial value or a function that returns initial value
 * - State updates are asynchronous
 * 
 * Common Interview Questions:
 * - How does useState work?
 * - What's the difference between useState and class component state?
 * - How to update state based on previous state?
 */

'use client';

import { useState } from 'react';

export default function UseStateExample() {
  // Basic useState - primitive value
  const [count, setCount] = useState(0);
  
  // useState with object
  const [user, setUser] = useState({ name: 'John', age: 25 });
  
  // useState with function initializer (lazy initialization)
  const [expensiveValue] = useState(() => {
    // This function runs only once on mount
    return Math.random() * 100;
  });

  // Update state based on previous state
  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };

  // Update object state (spread to maintain immutability)
  const updateUser = () => {
    setUser(prevUser => ({
      ...prevUser,
      age: prevUser.age + 1
    }));
  };

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useState Hook</h2>
      
      <div>
        <p>Count: {count}</p>
        <button 
          onClick={increment}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment
        </button>
      </div>

      <div>
        <p>User: {user.name}, Age: {user.age}</p>
        <button 
          onClick={updateUser}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Increase Age
        </button>
      </div>

      <div>
        <p>Expensive Value (calculated once): {expensiveValue.toFixed(2)}</p>
      </div>
    </div>
  );
}
