import type { FollowupStageId } from "@/lib/crm-pipeline";

export type InboxFilterId =
  | "all" | "mine" | "unassigned" | "unread" | "awaiting" | "urgent" | "template"
  | "bot" | "crm" | "overdue" | "crmhigh" | "crmmine" | "crmtoday";

export type InboxStageFilter = "all" | FollowupStageId;
