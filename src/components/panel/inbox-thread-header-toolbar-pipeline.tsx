"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { FOLLOWUP_OPEN_STAGES, followupStageLabel } from "@/lib/crm-pipeline";
import { cx } from "@/lib/cx";
import { inboxCtrl as ctrl } from "@/lib/inbox-shared";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "stageAction" | "staging" | "activeFollowup" | "crmById" | "assigning" | "renaming"
>;

export function InboxThreadHeaderToolbarPipeline({
  active,
  stageAction,
  staging,
  activeFollowup,
  crmById,
  assigning,
  renaming,
}: Props) {
  return (
    <>
      <form
        action={stageAction}
        className="flex shrink-0 items-center gap-1"
        onSubmit={(event) => {
          if (activeFollowup) return;
          const nextStage = String(new FormData(event.currentTarget).get("stage") || "");
          if (!nextStage || nextStage === active.pipelineStage) return;
          const crmOpen = crmById[active.id]?.openCount ?? 0;
          if (crmOpen <= 1) return;
          const from = followupStageLabel(active.pipelineStage);
          const ok = window.confirm(
            `¿Cambiar etapa de ${from}? Hay ${crmOpen} seguimientos abiertos: solo se actualizan los que estaban en ${from}.`,
          );
          if (!ok) event.preventDefault();
        }}
      >
        <input type="hidden" name="conversationId" value={active.id} />
        {!activeFollowup ? (
          <select
            name="stage"
            defaultValue={active.pipelineStage}
            key={`${active.id}-s-${active.pipelineStage}`}
            aria-label="Etapa"
            title="Etapa del chat (CRM: solo la misma etapa anterior)"
            disabled={staging}
            className={cx(ctrl, "w-[6rem]")}
            onChange={(event) => event.currentTarget.form?.requestSubmit()}
          >
            {FOLLOWUP_OPEN_STAGES.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.label}
              </option>
            ))}
          </select>
        ) : (
          <input type="hidden" name="stage" value={active.pipelineStage} />
        )}
        <select
          name="status"
          defaultValue={active.status}
          key={`${active.id}-st-${active.status}`}
          aria-label="Estado"
          title="Estado del chat"
          disabled={staging}
          className={cx(ctrl, "w-[5.2rem]")}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          <option value="open">Abierta</option>
          <option value="pending">Pendiente</option>
          <option value="closed">Cerrada</option>
        </select>
      </form>
      {(assigning || staging || renaming) && (
        <span className="shrink-0 text-[10px] text-muted">Guardando…</span>
      )}
    </>
  );
}