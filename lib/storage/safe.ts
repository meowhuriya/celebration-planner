/**
 * Safe Browser LocalStorage Helpers
 * Resilient, SSR-safe localStorage access with schema/fallback error recovery.
 */

export function safeLocalStorageGet<T>(
  key: string,
  fallback: T,
  validator?: (data: unknown) => { success: boolean; data?: T }
): T {
  if (typeof window === "undefined" || !window.localStorage) {
    return fallback;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;

    const parsed = JSON.parse(raw);
    if (validator) {
      const res = validator(parsed);
      return res.success && res.data !== undefined ? res.data : fallback;
    }
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function safeLocalStorageSet(key: string, value: unknown): boolean {
  if (typeof window === "undefined" || !window.localStorage) {
    return false;
  }

  try {
    const serialized = typeof value === "string" ? value : JSON.stringify(value);
    window.localStorage.setItem(key, serialized);
    return true;
  } catch {
    return false;
  }
}

export function safeLocalStorageRemove(key: string): boolean {
  if (typeof window === "undefined" || !window.localStorage) {
    return false;
  }

  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}
