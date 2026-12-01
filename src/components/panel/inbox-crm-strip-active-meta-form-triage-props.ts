import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

export type InboxCrmStripActiveMetaFormTriageProps = {
  activeFollowupId: string;
  assignedTo: string;
  priority: string;
  assignees: InboxAssignee[];
  savingCrmMeta: boolean;
};