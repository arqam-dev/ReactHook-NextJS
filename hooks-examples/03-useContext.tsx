/**
 * useContext Hook
 * 
 * Allows you to consume context values without prop drilling.
 * Used with Context API to share data across component tree.
 * 
 * Key Points:
 * - Consumes context created by React.createContext
 * - Re-renders when context value changes
 * - More efficient than prop drilling
 * - Can be used with multiple contexts
 * 
 * Common Interview Questions:
 * - What is prop drilling and how does useContext solve it?
 * - When should you use Context vs props?
 * - How does context cause re-renders?
 */

'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// Step 1: Create a context
interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// Step 2: Create a provider component
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

// Step 3: Custom hook to use context (with error handling)
function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}

// Component that uses the context
function ThemedButton() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`px-4 py-2 rounded ${
        theme === 'light' 
          ? 'bg-gray-200 text-black' 
          : 'bg-gray-800 text-white'
      }`}
    >
      Current Theme: {theme} (Click to toggle)
    </button>
  );
}

// Another component using the same context
function ThemeDisplay() {
  const { theme } = useTheme();

  return (
    <div className={`p-4 rounded ${
      theme === 'light' ? 'bg-yellow-100' : 'bg-blue-900'
    }`}>
      <p>Theme is: {theme}</p>
    </div>
  );
}

// Main component
export default function UseContextExample() {
  return (
    <ThemeProvider>
      <div className="p-4 space-y-4">
        <h2 className="text-2xl font-bold">useContext Hook</h2>
        <ThemedButton />
        <ThemeDisplay />
        <p className="text-sm text-gray-600">
          Both components share the same theme state without prop drilling
        </p>
      </div>
    </ThemeProvider>
  );
}
