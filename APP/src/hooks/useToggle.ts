import { useState, useCallback } from 'react';

export function useToggle(init = false) {
  const [value, setValue] = useState(init);
  const toggle = useCallback(() => setValue((v) => !v), []);
  return [value, toggle, setValue] as const;
}
