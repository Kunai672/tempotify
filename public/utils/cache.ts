const CACHE_TTL = 24 * 60 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  timestamp: number;
}

export const getCache = <T>(key: string): T | null => {
  if (typeof window === "undefined") return null;

  try {
    const entry = localStorage.getItem(key);
    if (!entry) return null;

    const parsed: CacheEntry<T> = JSON.parse(entry);
    const isExpired = Date.now() - parsed.timestamp > CACHE_TTL;

    if (isExpired) {
      localStorage.removeItem(key);
      return null;
    }

    return parsed.data;
  } catch {
    return null;
  }
};

export const setCache = <T>(key: string, data: T): void => {
  if (typeof window === "undefined") return;

  try {
    const entry: CacheEntry<T> = {
      data,
      timestamp: Date.now(),
    };
    localStorage.setItem(key, JSON.stringify(entry));
  } catch {
    // Ignore quota exceeded errors
  }
};

export const clearCache = (key: string): void => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
};

export const buildCacheKey = (
  prefix: string,
  ...parts: (string | number)[]
): string => {
  return `${prefix}:${parts.join(":")}`;
};