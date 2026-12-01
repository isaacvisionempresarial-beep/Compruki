import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";

export type InboxComposerFormComposeProps = Pick<
  InboxComposerFormProps,
  | "active"
  | "withinCustomerWindow"
  | "draft"
  | "setDraft"
  | "composerKey"
  | "composerRef"
  | "maybeSignalTyping"
  | "drafting"
  | "draftAction"
  | "quickCategory"
  | "setQuickCategory"
  | "quickReplyId"
  | "setQuickReplyId"
  | "quickReplies"
  | "shownOrders"
  | "sending"
>;
