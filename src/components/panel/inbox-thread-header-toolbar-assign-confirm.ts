import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export function confirmInboxAssignChange({
  mode,
  previousAssigneeId,
  assigneeName,
  activeFollowup,
}: {
  mode: "change" | "take";
  previousAssigneeId: string | null | undefined;
  assigneeName: (userId: string) => string;
  activeFollowup?: PhoneFollowupChip | null;
}) {
  if (!previousAssigneeId) return true;
  const owner = assigneeName(previousAssigneeId);
  const openCount = activeFollowup?.openCount ?? 0;
  if (mode === "take") {
    return window.confirm(
      openCount > 1
        ? `¿Tomar este chat de ${owner}? Hay ${openCount} seguimientos abiertos: solo se mueven los libres o de ${owner}.`
        : `¿Tomar este chat de ${owner}? En CRM solo se mueven seguimientos libres o de ${owner}.`,
    );
  }
  return window.confirm(
    openCount > 1
      ? `¿Cambiar responsable de ${owner}? Hay ${openCount} seguimientos abiertos: solo se mueven los libres o de ${owner}.`
      : `¿Cambiar responsable de ${owner}? En CRM solo se mueven seguimientos libres o de ${owner}.`,
  );
}
