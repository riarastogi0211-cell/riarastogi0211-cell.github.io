// Tiny persisted store: localStorage with a silent in-memory fallback
// (private browsing / storage disabled) + pub/sub.

const KEY = "ria-portfolio:v1";
const defaults = { theme: null }; // null = follow prefers-color-scheme

const memory = new Map();
const storage = (() => {
  try {
    const t = "__probe__";
    window.localStorage.setItem(t, t);
    window.localStorage.removeItem(t);
    return window.localStorage;
  } catch {
    return {
      getItem: (k) => (memory.has(k) ? memory.get(k) : null),
      setItem: (k, v) => memory.set(k, String(v)),
      removeItem: (k) => memory.delete(k),
    };
  }
})();

function load() {
  try {
    return { ...defaults, ...JSON.parse(storage.getItem(KEY) || "{}") };
  } catch {
    return { ...defaults };
  }
}

let state = load();
const subs = new Set();

export const store = {
  get: (key) => state[key],
  set(key, value) {
    state = { ...state, [key]: value };
    try {
      storage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* quota / disabled, state still lives in memory */
    }
    subs.forEach((fn) => fn(state, key));
  },
  subscribe(fn) {
    subs.add(fn);
    return () => subs.delete(fn);
  },
  reset() {
    state = { ...defaults };
    storage.removeItem(KEY);
    subs.forEach((fn) => fn(state, "*"));
  },
};
