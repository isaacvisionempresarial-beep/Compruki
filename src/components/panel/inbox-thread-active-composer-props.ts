import type { InboxThreadActiveComposerCrmKeys } from "@/components/panel/inbox-thread-active-composer-props-keys";
import type { InboxThreadActiveProps } from "@/components/panel/inbox-thread-props";

export type InboxThreadActiveComposerProps = Pick<
  InboxThreadActiveProps,
  | "active"
  | "withinCustomerWindow"
  | "customerWindow"
  | "businessPhoneLabel"
  | "sendAction"
  | "sending"
  | "sendState"
  | "draft"
  | "setDraft"
  | "composerKey"
  | "composerRef"
  | "maybeSignalTyping"
  | "draftAction"
  | "drafting"
  | "quickCategory"
  | "setQuickCategory"
  | "quickReplyId"
  | "setQuickReplyId"
  | "quickReplies"
  | "shownOrders"
  | "templates"
  | "templateKey"
  | "setTemplateKey"
  | "selectedTemplate"
  | "templatePositions"
  | "templateVarValues"
  | "setTemplateVarValues"
  | "templateValuesJoined"
  | InboxThreadActiveComposerCrmKeys
>;