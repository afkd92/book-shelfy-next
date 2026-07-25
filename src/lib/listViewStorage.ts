export type SortOption = "title" | "release";

export type ListViewPreference = {
  sort: SortOption;
  confirmOnly: boolean;
};

const STORAGE_KEY = "shelfy-list-view-preference";
const DEFAULT_PREFERENCE: ListViewPreference = {
  sort: "release",
  confirmOnly: false,
};

let cachedRaw: string | null = null;
let cachedPreference: ListViewPreference = DEFAULT_PREFERENCE;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export function getListViewPreference(): ListViewPreference {
  if (typeof window === "undefined") return DEFAULT_PREFERENCE;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedPreference = raw
      ? { ...DEFAULT_PREFERENCE, ...(JSON.parse(raw) as Partial<ListViewPreference>) }
      : DEFAULT_PREFERENCE;
  }
  return cachedPreference;
}

export function getServerListViewPreference(): ListViewPreference {
  return DEFAULT_PREFERENCE;
}

export function subscribeListViewPreference(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function setListViewPreference(updates: Partial<ListViewPreference>) {
  const preference = { ...getListViewPreference(), ...updates };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(preference));
  cachedRaw = null;
  notify();
}
