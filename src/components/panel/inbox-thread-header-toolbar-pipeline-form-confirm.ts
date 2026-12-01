import type { FormEvent } from "react";
import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { followupStageLabel } from "@/lib/crm-pipeline";

type Args = Pick<InboxThreadHeaderToolbarProps, "active" | "activeFollowup" | "crmById">;

export function confirmPipelineStageChange(event: FormEvent<HTMLFormElement>, { active, activeFollowup, crmById }: Args) {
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
}