/**
 * Cache Management Utility
 * Simple in-memory caching with TTL support
 */

class Cache {
  constructor() {
    this.store = new Map();
  }

  set(key, value, ttl = 30000) {
    // ttl in milliseconds (default: 30 seconds)
    const expiresAt = Date.now() + ttl;
    this.store.set(key, { value, expiresAt });
  }

  get(key) {
    const item = this.store.get(key);
    if (!item) return null;

    if (item.expiresAt < Date.now()) {
      this.store.delete(key);
      return null;
    }

    return item.value;
  }

  clear() {
    this.store.clear();
  }

  has(key) {
    return this.get(key) !== null;
  }

  delete(key) {
    this.store.delete(key);
  }
}

export const cache = new Cache();

/**
 * Cached fetch wrapper
 * @param {string} key - Cache key
 * @param {function} fetcher - Async function to fetch data
 * @param {number} ttl - Time to live in milliseconds
 */
export const cachedFetch = async (key, fetcher, ttl = 30000) => {
  const cached = cache.get(key);
  if (cached) return cached;

  const data = await fetcher();
  cache.set(key, data, ttl);
  return data;
};

export default cache;
