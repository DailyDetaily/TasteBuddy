const accountPrefix = 'tastebuddy.search-history.v2:';
const guestPrefix = 'tastebuddy.guest-search.v2:';

function location(owner?: string, guestID = 'guest') {
  return owner
    ? { store: window.localStorage, key: accountPrefix + owner }
    : { store: window.sessionStorage, key: guestPrefix + guestID };
}

export function loadRecentSearches(owner?: string, guestID?: string): string[] {
  try {
    const { store, key } = location(owner, guestID);
    const values: unknown = JSON.parse(store.getItem(key) ?? '[]');
    return Array.isArray(values) ? values.filter((v): v is string => typeof v === 'string').slice(0, 5) : [];
  } catch { return []; }
}

export function saveRecentSearches(values: string[], owner?: string, guestID?: string) {
  try {
    const { store, key } = location(owner, guestID);
    store.setItem(key, JSON.stringify(values.slice(0, 5)));
  } catch { /* Input remains usable with browser storage disabled. */ }
}

export function clearGuestSearchHistory() {
  try {
    const store = window.sessionStorage;
    for (const key of Object.keys(store)) if (key.startsWith(guestPrefix)) store.removeItem(key);
  } catch { /* Session storage is optional. */ }
}

export function clearAccountSearchHistory(owner: string) {
  window.localStorage.removeItem(accountPrefix + owner);
}
