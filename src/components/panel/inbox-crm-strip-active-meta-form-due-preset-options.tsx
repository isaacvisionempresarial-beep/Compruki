import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export function InboxCrmStripActiveMetaFormDuePresetOptions({ activeFollowup }: { activeFollowup: PhoneFollowupChip }) {
  return (
    <>
      <option value="">{activeFollowup.dueLabel ? (activeFollowup.overdue ? `Venc. ${activeFollowup.dueLabel}` : activeFollowup.dueLabel) : "Vence…"}</option>
      <option value="today">Hoy</option><option value="tomorrow">Mañana</option><option value="plus2">+2 días</option>
      <option value="plus7">+7 días</option><option value="clear">Sin fecha</option>
    </>
  ); }
