/**
 * Safe localStorage wrapper so the app never crashes in private browsing
 * or restricted storage environments.
 */
export function getStorageItem(key, fallbackValue = null) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : fallbackValue;
  } catch {
    return fallbackValue;
  }
}

export function setStorageItem(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Silently ignore quota or access errors in Phase 1
  }
}
