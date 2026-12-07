import { useState } from 'react';

export function useFilters<T extends Record<string, string>>(initial: T) {
  const [draft, setDraft] = useState(initial);
  const [filters, setFilters] = useState(initial);

  function update<K extends keyof T>(key: K, value: T[K]) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  function search() {
    setFilters({ ...draft });
  }

  function clear() {
    setDraft({ ...initial });
    setFilters({ ...initial });
  }

  return { draft, filters, update, search, clear };
}
