'use client';

import { useEffect, useState } from 'react';

// Wait until the value stops changing before returning it, which avoids searching on every keystroke.
export function useDebouncedValue<T>(value: T, delayMs = 300): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    // Cancel the previous timer whenever the value changes, then start a fresh delay.
    const id = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(id);
  }, [value, delayMs]);

  return debounced;
}