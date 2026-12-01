import { type Dispatch, type RefObject, type SetStateAction } from "react";
import { type FollowupStageId } from "@/lib/crm-pipeline";
import {
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxActionState, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

export type InboxComposerActionFn = (payload: FormData) => void;

export type InboxComposerProps = {
  active: InboxConversation;
  withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean };
  businessPhoneLabel: string;
  sendAction: InboxComposerActionFn;
  sending: boolean;
  sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void;
  draftAction: InboxComposerActionFn;
  drafting: boolean;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
  shownOrders: PhoneOrderChip[];
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  activeFollowup: PhoneFollowupChip | null;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  resolvingFollow: boolean;
  resolveFollowAction: InboxComposerActionFn;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  movingCrmStage: boolean;
  savingCrmMeta: boolean;
  navIsCrm: boolean;
  filter: InboxFilterId;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
};