import type { PhoneFollowupChip } from "@/lib/crm-contacts";

export function InboxCrmStripActiveToolbarBadge({
  activeFollowup,
  openFollowups,
}: {
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
}) {
  const index =
    openFollowups.length > 1
      ? ` ${Math.max(1, openFollowups.findIndex((item) => item.id === activeFollowup.id) + 1)}/${openFollowups.length}`
      : "";
  return (
    <span className="shrink-0 rounded-[4px] bg-card px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">
      CRM{index}
    </span>
  );
}
