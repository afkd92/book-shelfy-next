import type { PublishFormValues } from "@/types/publishForm";

const STORAGE_KEY = "shelfy-publication-date";
const EMPTY_PUBLICATIONS: PublishFormValues[] = [];

let cachedRaw: string | null = null;
let cachedPublications: PublishFormValues[] = EMPTY_PUBLICATIONS;

export function getPublications(): PublishFormValues[] {
  if (typeof window === "undefined") return EMPTY_PUBLICATIONS;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedPublications = raw ? (JSON.parse(raw) as PublishFormValues[]) : [];
  }
  return cachedPublications;
}

export function getServerPublications(): PublishFormValues[] {
  return EMPTY_PUBLICATIONS;
}

export function subscribePublications(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

export function addPublications(newBook: PublishFormValues) {
  const publications = getPublications();
  const newPublications = [...publications, newBook];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPublications));
  cachedRaw = null;
}
