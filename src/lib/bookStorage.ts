import type { PublishFormValues } from "@/types/bookForm";

const STORAGE_KEY = "shelfy-publication-date";

export function getPublications(): PublishFormValues[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw) as PublishFormValues[];
}

export function addPublications(newBook: PublishFormValues) {
  const publications = getPublications();
  const newPublications = [...publications, newBook];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPublications));
}
