import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";
import type { Dispatch, MutableRefObject, RefObject, SetStateAction } from "react";
import { type FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import {
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type {
  InboxActionState,
  InboxAssignee,
  InboxTemplateOption,
} from "@/server/whatsapp-inbox-actions";

/** Props del hilo activo (sin envoltorio de panel ni `active` obligatorio). */
export type InboxThreadBodyProps = {
  setMobilePane: (pane: "list" | "thread") => void;
  renameAction: InboxThreadActionFn;
  renaming: boolean;
  copyActivePhone: () => void | Promise<void>;
  phoneCopied: boolean;
  assignAction: InboxThreadActionFn;
  assigning: boolean;
  assigneeName: (userId: string) => string;
  activeFollowup: PhoneFollowupChip | null;
  assignees: InboxAssignee[];
  actorUserId: string;
  takeOverAction: InboxThreadActionFn;
  takingOver: boolean;
  filter: InboxFilterId;
  stageAction: InboxThreadActionFn;
  staging: boolean;
  followAction: InboxThreadActionFn;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  contextReady: boolean;
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmById: Record<string, PhoneFollowupChip>;
  crmStageAction: InboxThreadActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: InboxThreadActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: InboxThreadActionFn;
  resolvingFollow: boolean;
  crmMetaAction: InboxThreadActionFn;
  savingCrmMeta: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  threadQuery: string;
  setThreadQuery: (value: string) => void;
  messages: InboxMessage[];
  failedCount: number;
  showFailed: boolean;
  setShowFailed: Dispatch<SetStateAction<boolean>>;
  threadRef: RefObject<HTMLDivElement | null>;
  threadMessages: InboxMessage[];
  brokenMediaIds: Record<string, true>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  copyMessageBody: (messageId: string, body: string) => void | Promise<void>;
  copiedMsgId: string | null;
  deliveryMark: (
    status: string,
    outbound: boolean,
    detail?: string,
  ) => { text: string; title: string; className: string } | null;
  withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean };
  sendAction: InboxThreadActionFn;
  sending: boolean;
  sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  businessPhoneLabel: string;
  draftAction: InboxThreadActionFn;
  drafting: boolean;
  navIsCrm: boolean;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
};

export type InboxThreadActiveProps = InboxThreadBodyProps & {
  active: InboxConversation;
};

export type InboxThreadPanelProps = InboxThreadBodyProps & {
  activeId: string | null;
  mobilePane: "list" | "thread";
  active: InboxConversation | null;
};