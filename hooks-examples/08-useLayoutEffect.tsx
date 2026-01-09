/**
 * useLayoutEffect Hook
 * 
 * Similar to useEffect but runs synchronously after all DOM mutations.
 * Runs before browser paints, so you can read layout and synchronously re-render.
 * 
 * Key Points:
 * - Runs synchronously after DOM updates, before paint
 * - Use for DOM measurements or animations that need to happen before paint
 * - Can block browser painting if heavy operations
 * - Same API as useEffect (function + dependencies)
 * 
 * Common Interview Questions:
 * - What's the difference between useEffect and useLayoutEffect?
 * - When should you use useLayoutEffect?
 * - What happens if useLayoutEffect is slow?
 */

'use client';

import { useState, useLayoutEffect, useRef, useEffect } from 'react';

export default function UseLayoutEffectExample() {
  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);

  // useEffect - runs AFTER paint (may cause flicker)
  useEffect(() => {
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      console.log('useEffect - Width:', rect.width, 'Height:', rect.height);
    }
  }, []);

  // useLayoutEffect - runs BEFORE paint (no flicker)
  useLayoutEffect(() => {
    if (boxRef.current) {
      const rect = boxRef.current.getBoundingClientRect();
      setWidth(rect.width);
      setHeight(rect.height);
      console.log('useLayoutEffect - Width:', rect.width, 'Height:', rect.height);
    }
  }, []);

  return (
    <div className="p-4 space-y-4">
      <h2 className="text-2xl font-bold">useLayoutEffect Hook</h2>
      
      <div className="space-y-2">
        <p className="text-sm text-gray-600">
          useLayoutEffect runs synchronously after DOM mutations but before browser paint.
          This prevents visual flicker when measuring DOM elements.
        </p>
        
        <div
          ref={boxRef}
          className="w-64 h-32 bg-blue-200 border-2 border-blue-500 rounded p-4"
        >
          <p>Box Dimensions:</p>
          <p>Width: {width}px</p>
          <p>Height: {height}px</p>
        </div>
      </div>

      <div className="p-4 bg-yellow-50 rounded">
        <h3 className="font-semibold mb-2">When to use useLayoutEffect:</h3>
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>Measuring DOM elements</li>
          <li>Animations that need to happen before paint</li>
          <li>Preventing visual flicker</li>
        </ul>
      </div>

      <div className="p-4 bg-red-50 rounded">
        <h3 className="font-semibold mb-2">⚠️ Warning:</h3>
        <p className="text-sm">
          useLayoutEffect blocks browser painting. Avoid heavy operations here.
          Prefer useEffect for most cases.
        </p>
      </div>
    </div>
  );
}
