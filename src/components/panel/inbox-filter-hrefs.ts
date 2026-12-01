import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";

/** Href destino del filtro (conserva conversación activa) y href actual del navegador. */
export function inboxFilterHrefs(nextFilter: FilterId, activeId: string | null) {
  const url = new URL(window.location.href);
  if (nextFilter === "all") url.searchParams.delete("f"); else url.searchParams.set("f", nextFilter);
  if (activeId) url.searchParams.set("c", activeId); else url.searchParams.delete("c");
  url.searchParams.delete("phone"); url.searchParams.delete("name");
  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  return { next, current };
}
