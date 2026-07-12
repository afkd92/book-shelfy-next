import type { PublishData, PublishFormValues } from "@/types/publishForm";

const STORAGE_KEY = "shelfy-publication-date";
const EMPTY_PUBLICATIONS: PublishData[] = [];

let cachedRaw: string | null = null;
let cachedPublications: PublishData[] = EMPTY_PUBLICATIONS;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

export function getPublications(): PublishData[] {
  if (typeof window === "undefined") return EMPTY_PUBLICATIONS;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedPublications = raw ? (JSON.parse(raw) as PublishData[]) : [];
  }
  return cachedPublications;
}

export function getServerPublications(): PublishData[] {
  return EMPTY_PUBLICATIONS;
}

export function subscribePublications(callback: () => void) {
  listeners.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

export function addPublications(newBook: PublishFormValues) {
  const publications = getPublications();
  const newPublication: PublishData = {
    id: Date.now(),
    ...newBook,
  };
  const newPublications = [...publications, newPublication];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPublications));
  cachedRaw = null;
  notify();
}

export function updateRelease(
  id: number,
  updates: Partial<Pick<PublishFormValues, "releaseDate" | "confirmFlag">>,
) {
  const publications = getPublications();
  const newPublications = publications.map((publication) =>
    publication.id === id ? { ...publication, ...updates } : publication,
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPublications));
  cachedRaw = null;
  notify();
}

export function updateComplete(targetId: number, isCompleted: boolean) {
  const publications = getPublications();
  const newPublications = publications.map((publication) =>
    publication.id === targetId
      ? { ...publication, releaseDate: "", completeFlag: isCompleted }
      : publication,
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(newPublications));
  cachedRaw = null;
  notify();
}

export function updatePublication(updateData: PublishData) {
  const publications = getPublications();
  const updatePublications = publications.map((item) => {
    return item.id === updateData.id
      ? {
          id: updateData.id,
          title: updateData?.title,
          furigana: updateData?.furigana,
          volume: updateData?.volume,
          publisher: updateData?.publisher,
          genre: updateData?.genre,
          releaseDate: updateData?.releaseDate,
          confirmFlag: updateData?.confirmFlag,
          completeFlag: updateData?.completeFlag,
        }
      : item;
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatePublications));
  cachedRaw = null;
  notify();
}
