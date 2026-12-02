"use client";

import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";

export function InboxAsideToolbarQuery({ query, setQuery, panelQuery }: { query: string; setQuery: (next: string) => void; panelQuery: string }) {
  const q = panelQuery.trim();
  return (
    <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={q ? `Buscar… (${q})` : "Buscar…"} aria-label="Buscar conversaciones"
      title={q ? "Busca en esta lista; la búsqueda del panel también filtra" : "Buscar por nombre, celular o mensaje"} className={cx(ctrl, "w-full")} />
  ); }
