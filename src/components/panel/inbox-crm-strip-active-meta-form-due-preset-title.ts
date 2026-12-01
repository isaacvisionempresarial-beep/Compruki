import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export function inboxCrmStripActiveMetaFormDuePresetTitle(activeFollowup: PhoneFollowupChip): string {
  if (activeFollowup.overdue) {
    return `Vencido (${activeFollowup.dueLabel}) · T hoy · M mañana · C sin fecha`;
  }
  if (activeFollowup.dueLabel) {
    return `Vence ${activeFollowup.dueLabel} · T hoy · M mañana · C sin fecha`;
  }
  return "Sin fecha · T hoy · M mañana · C limpiar";
}