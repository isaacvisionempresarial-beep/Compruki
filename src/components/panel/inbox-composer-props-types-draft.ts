import { type Dispatch, type RefObject, type SetStateAction } from "react";
import type { InboxComposerActionFn } from "@/components/panel/inbox-composer-action-fn";
import type { InboxComposerPropsDraftTemplates } from "@/components/panel/inbox-composer-props-types-draft-templates";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type InboxComposerPropsDraft = InboxComposerPropsDraftTemplates & { active: InboxConversation; withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean }; businessPhoneLabel: string;
  sendAction: InboxComposerActionFn; sending: boolean; sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string; setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number; composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void; draftAction: InboxComposerActionFn; drafting: boolean; };
