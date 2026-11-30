"use client";

import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { cx } from "@/lib/cx";
import {
  inboxBtn as btn,
  inboxBtnIconDark as btnIconDark,
  inboxCtrl as ctrl,
  type InboxFilterId,
  type InboxStageFilter,
} from "@/lib/inbox-shared";
import { InboxAsideFilterTabs } from "@/components/panel/inbox-aside-filter-tabs";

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
}: {
  openAction: (payload: FormData) => void;
  opening: boolean;
  query: string;
  setQuery: (value: string) => void;
  panelQuery: string;
  filter: InboxFilterId;
  navigateInboxFilter: (next: InboxFilterId) => void;
  filterCounts: Record<InboxFilterId, number>;
  stageFilter: InboxStageFilter;
  setStageFilter: (value: InboxStageFilter) => void;
  unreadTotal: number;
  readAction: (payload: FormData) => void;
  markingRead: boolean;
}) {
  return (
    <div className="shrink-0 space-y-1 border-b border-line p-1.5">
      <form action={openAction} className="flex items-center gap-1">
        <input
          name="phone"
          required
          placeholder="Celular"
          aria-label="Celular"
          className={cx(ctrl, "min-w-0 flex-1")}
        />
        <input type="hidden" name="contactName" value="" />
        <button
          type="submit"
          disabled={opening}
          className={btnIconDark}
          title="Abrir chat"
          aria-label="Abrir chat"
        >
          {opening ? "…" : "+"}
        </button>
      </form>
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
      <select
        aria-label="Filtrar por etapa"
        value={stageFilter}
        onChange={(event) => setStageFilter(event.target.value as InboxStageFilter)}
        className={cx(ctrl, "w-full")}
      >
        <option value="all">Todas las etapas</option>
        {FOLLOWUP_OPEN_STAGES.map((stage) => (
          <option key={stage.id} value={stage.id}>
            {stage.label}
          </option>
        ))}
      </select>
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