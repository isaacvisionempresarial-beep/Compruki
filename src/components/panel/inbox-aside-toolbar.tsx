"use client";

import { InboxAsideFilterTabs } from "@/components/panel/inbox-aside-filter-tabs";
import { InboxAsideToolbarOpen } from "@/components/panel/inbox-aside-toolbar-open";
import { InboxAsideToolbarStage } from "@/components/panel/inbox-aside-toolbar-stage";
import type { InboxAsideToolbarProps } from "@/components/panel/inbox-aside-toolbar-types";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";

export type { InboxAsideToolbarProps } from "@/components/panel/inbox-aside-toolbar-types";

export function InboxAsideToolbar({
  openAction,
  opening,
  query,
  setQuery,
  panelQuery,
  filter,
  navigateInboxFilter,
  filterCounts,
  stageFilter,
  setStageFilter,
  unreadTotal,
  readAction,
  markingRead,
}: InboxAsideToolbarProps) {
  return (
    <div className="shrink-0 space-y-1 border-b border-line p-1.5">
      <InboxAsideToolbarOpen openAction={openAction} opening={opening} />
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder={panelQuery.trim() ? `Buscar… (${panelQuery.trim()})` : "Buscar…"}
        aria-label="Buscar conversaciones"
        title={
          panelQuery.trim()
            ? "Busca en esta lista; la búsqueda del panel también filtra"
            : "Buscar por nombre, celular o mensaje"
        }
        className={cx(ctrl, "w-full")}
      />
      <InboxAsideFilterTabs
        filter={filter}
        navigateInboxFilter={navigateInboxFilter}
        filterCounts={filterCounts}
      />
      <InboxAsideToolbarStage stageFilter={stageFilter} setStageFilter={setStageFilter} />
      {unreadTotal > 0 ? (
        <form action={readAction}>
          <button type="submit" disabled={markingRead} className={cx(btn, "w-full")}>
            {markingRead ? "…" : `Leídos (${unreadTotal})`}
          </button>
        </form>
      ) : null}
    </div>
  );
}
