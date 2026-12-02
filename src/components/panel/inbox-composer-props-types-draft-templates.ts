import type { Dispatch, SetStateAction } from "react";
import type { InboxQuickReply, QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type InboxComposerPropsDraftTemplates = {
  quickCategory: QuickReplyCategory | ""; setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string; setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[]; shownOrders: PhoneOrderChip[]; templates: InboxTemplateOption[];
  templateKey: string; setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null; templatePositions: number[]; templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>; templateValuesJoined: string;
  activeFollowup: PhoneFollowupChip | null; following: boolean;
};
