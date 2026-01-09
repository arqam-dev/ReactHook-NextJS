# React Hooks Learning Guide

This folder contains examples of essential React hooks that are commonly asked in interviews and frequently used in React/Next.js projects.

## Hooks Covered

### 1. **useState** (`01-useState.tsx`)
- Most fundamental hook for managing component state
- Returns `[state, setState]` pair
- Can accept initial value or function

### 2. **useEffect** (`02-useEffect.tsx`)
- Handles side effects (API calls, subscriptions, DOM manipulation)
- Replaces lifecycle methods from class components
- Cleanup function for subscriptions

### 3. **useContext** (`03-useContext.tsx`)
- Consumes context values without prop drilling
- Used with Context API
- More efficient than passing props through multiple levels

### 4. **useReducer** (`04-useReducer.tsx`)
- Alternative to useState for complex state logic
- Similar to Redux pattern
- Better for state with multiple sub-values

### 5. **useCallback** (`05-useCallback.tsx`)
- Memoizes functions to prevent unnecessary re-renders
- Useful when passing functions to memoized child components
- Returns same function reference if dependencies unchanged

### 6. **useMemo** (`06-useMemo.tsx`)
- Memoizes expensive computation results
- Only recalculates when dependencies change
- Similar to useCallback but for values

### 7. **useRef** (`07-useRef.tsx`)
- Creates mutable reference that persists across renders
- Doesn't cause re-renders when value changes
- Common uses: DOM references, storing previous values, timers

### 8. **useLayoutEffect** (`08-useLayoutEffect.tsx`)
- Similar to useEffect but runs synchronously before paint
- Use for DOM measurements or preventing visual flicker
- Can block browser painting if heavy

### 9. **Custom Hooks** (`09-custom-hooks.tsx`)
- Functions starting with "use" that can call other hooks
- Extract and reuse stateful logic
- Examples: useCounter, useLocalStorage, useFetch

## How to Use

Each file is a standalone React component that demonstrates the hook. You can:

1. Import and use them in your Next.js pages
2. Study the code and comments
3. Experiment by modifying the examples

## Common Interview Questions

- **useState**: How does it work? Difference from class component state?
- **useEffect**: When does it run? What is cleanup? How to prevent infinite loops?
- **useContext**: What is prop drilling? When to use Context vs props?
- **useReducer**: When to use vs useState? How does it relate to Redux?
- **useCallback/useMemo**: When to use? Difference between them? Do they always improve performance?
- **useRef**: Difference from useState? When to use?
- **useLayoutEffect**: Difference from useEffect? When to use?
- **Custom Hooks**: What are they? How do they work? Can you share state?

## Tips for Learning

1. Start with `useState` and `useEffect` - these are the most important
2. Understand when to use each hook
3. Practice by building small projects
4. Remember: hooks must be called at the top level (not in loops/conditions)
