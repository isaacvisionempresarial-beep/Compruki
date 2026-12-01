"use client";

import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl, type InboxStageFilter } from "@/lib/inbox-shared";

export function InboxAsideToolbarStage({
  stageFilter,
  setStageFilter,
}: {
  stageFilter: InboxStageFilter;
  setStageFilter: (next: InboxStageFilter) => void;
}) {
  return (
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
  );
}
