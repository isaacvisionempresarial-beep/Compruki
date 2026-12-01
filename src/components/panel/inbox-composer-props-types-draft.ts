import { type Dispatch, type RefObject, type SetStateAction } from "react";
import type { InboxComposerActionFn } from "@/components/panel/inbox-composer-action-fn";
import { type InboxQuickReply, type QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxActionState, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type InboxComposerPropsDraft = {
  active: InboxConversation; withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean }; businessPhoneLabel: string;
  sendAction: InboxComposerActionFn; sending: boolean;
  sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string; setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number; composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void;
  draftAction: InboxComposerActionFn; drafting: boolean;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string; setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[]; shownOrders: PhoneOrderChip[]; templates: InboxTemplateOption[];
  templateKey: string; setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null; templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  activeFollowup: PhoneFollowupChip | null; following: boolean;
};
