export type SyncSectionId = "sync-crear" | "sync-incidencia" | "sync-cerrado" | "cola-dropi" | "sync-anotados";

export const SYNC_SECTION_IDS: readonly SyncSectionId[] = [
  "sync-crear",
  "sync-incidencia",
  "sync-cerrado",
  "cola-dropi",
  "sync-anotados",
];

export function syncFocusHref(number: string) {
  return `/panel/sincronizacion/${encodeURIComponent(number)}`;
}

export function syncSectionHref(section: SyncSectionId = "sync-crear") {
  return `/panel/sincronizacion#${section}`;
}
