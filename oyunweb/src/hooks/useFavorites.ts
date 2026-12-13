import { useCallback, useEffect, useState } from 'react';
import { SITE } from '../data/games';

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(SITE.storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

export function useFavorites() {
  const [favorites, setFavorites] = useState<string[]>(read);

  // Diğer sekmelerle senkron
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === SITE.storageKey) setFavorites(read());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggle = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(SITE.storageKey, JSON.stringify(next));
      } catch {
        /* depolama kapalıysa sessizce devam et */
      }
      return next;
    });
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  return { favorites, toggle, isFavorite };
}
