/**
 * localStorage helper for persisting user preferences
 */

const STORAGE_KEY = 'jazzgroove';

const defaults = {
  volume: 80,
  lastChannel: null,
  favorites: [],
  sleepTimer: 0
};

export function load() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? { ...defaults, ...JSON.parse(stored) } : defaults;
  } catch {
    return defaults;
  }
}

export function save(data) {
  try {
    const current = load();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...data }));
  } catch {
    // localStorage not available
  }
}

export function get(key) {
  return load()[key];
}

export function set(key, value) {
  save({ [key]: value });
}
