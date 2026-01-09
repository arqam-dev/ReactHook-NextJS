/**
 * useReducer Hook
 * 
 * Alternative to useState for managing complex state logic.
 * Similar to Redux pattern - state updates through actions.
 * 
 * Key Points:
 * - Better for complex state with multiple sub-values
 * - Predictable state updates through actions
 * - Can extract state logic outside component
 * - Takes reducer function and initial state
 * 
 * Common Interview Questions:
 * - When to use useReducer vs useState?
 * - How does useReducer relate to Redux?
 * - What is a reducer function?
 */

'use client';

import { useReducer } from 'react';

// Define state type
interface CounterState {
  count: number;
  step: number;
}

// Define action types
type CounterAction =
  | { type: 'increment' }
  | { type: 'decrement' }
  | { type: 'reset' }
  | { type: 'setStep'; payload: number };

// Reducer function - pure function that takes state and action, returns new state
function counterReducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'increment':
      return { ...state, count: state.count + state.step };
    case 'decrement':
      return { ...state, count: state.count - state.step };
    case 'reset':
      return { count: 0, step: state.step };
    case 'setStep':
      return { ...state, step: action.payload };
    default:
      return state;
  }
}

export default function UseReducerExample() {
  // useReducer(reducer, initialState)
  const [state, dispatch] = useReducer(counterReducer, {
    count: 0,
    step: 1
  });

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useReducer Hook</h2>
      
      <div>
        <p>Count: {state.count}</p>
        <p>Step: {state.step}</p>
      </div>

      <div className="flex gap-2">
        <button
          onClick={() => dispatch({ type: 'increment' })}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Increment (+{state.step})
        </button>
        <button
          onClick={() => dispatch({ type: 'decrement' })}
          className="px-4 py-2 bg-red-500 text-white rounded"
        >
          Decrement (-{state.step})
        </button>
        <button
          onClick={() => dispatch({ type: 'reset' })}
          className="px-4 py-2 bg-gray-500 text-white rounded"
        >
          Reset
        </button>
      </div>

      <div>
        <label>
          Step:
          <input
            type="number"
            value={state.step}
            onChange={(e) => dispatch({ 
              type: 'setStep', 
              payload: parseInt(e.target.value) || 1 
            })}
            className="ml-2 px-2 py-1 border rounded"
          />
        </label>
      </div>
    </div>
  );
}
