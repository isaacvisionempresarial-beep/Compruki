import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";

export function InboxAsideListItemCrmBadge({ crmChip }: { crmChip: PhoneFollowupChip }) {
  return (
    <span
      className={cx(
        "rounded-[4px] px-1 text-[9px] font-bold",
        crmChip.overdue
          ? "bg-danger-tint text-danger"
          : crmChip.high
            ? "bg-warning-tint text-warning"
            : "bg-subtle text-muted",
      )}
      title={[
        "CRM",
        crmChip.stageLabel,
        crmChip.dueLabel,
        crmChip.high ? "alta" : "",
        crmChip.orderNumber,
        crmChip.openCount > 1 ? `+${crmChip.openCount - 1}` : "",
      ]
        .filter(Boolean)
        .join(" · ")}
    >
      {crmChip.overdue ? "vencido" : crmChip.dueToday ? "hoy" : crmChip.high ? "alta" : "CRM"}
    </span>
  );
}
