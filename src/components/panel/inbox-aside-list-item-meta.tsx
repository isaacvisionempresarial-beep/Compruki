"use client";

import { followupStageLabel } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxAsideListItemMeta({
  item,
  crmChip,
  assigneeName,
}: {
  item: InboxConversation;
  crmChip: PhoneFollowupChip | undefined;
  assigneeName: (userId: string) => string;
}) {
  return (
    <>
      <p
        className="truncate text-[11px] leading-4 text-muted"
        title={
          crmChip?.note?.trim()
            ? `CRM: ${crmChip.note.trim()}`
            : item.lastMessagePreview || (crmChip ? "CRM · sin chat reciente" : undefined)
        }
      >
        {crmChip?.note?.trim()
          ? crmChip.note.trim()
          : item.lastMessagePreview || (crmChip ? "CRM · sin chat reciente" : "—")}
      </p>
      <p className="truncate text-[9px] font-semibold tracking-wide text-muted uppercase">
        {followupStageLabel(item.pipelineStage)} · {assigneeName(item.assignedTo)}
        {crmChip ? ` · ${crmChip.stageLabel}` : ""}
        {crmChip?.dueLabel ? ` · ${crmChip.dueLabel}` : ""}
      </p>
    </>
  );
}
