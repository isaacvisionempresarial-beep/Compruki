import type { Dispatch, RefObject, SetStateAction } from "react";
import type { InboxQuickReply, QuickReplyCategory } from "@/lib/inbox-quick-replies";
import type { InboxActionState, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";
import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";

export type InboxThreadComposerDraftProps = {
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
  templateValuesJoined: string; businessPhoneLabel: string;
  draftAction: InboxThreadActionFn; drafting: boolean;
};
