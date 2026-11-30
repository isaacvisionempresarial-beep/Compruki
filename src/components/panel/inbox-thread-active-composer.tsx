"use client";

import { InboxComposer } from "@/components/panel/inbox-composer";
import type { InboxThreadActiveProps } from "@/components/panel/inbox-thread-props";

type Props = Pick<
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
  | "activeFollowup"
  | "following"
  | "createCrmHoy"
  | "createCrmTomorrow"
  | "resolvingFollow"
  | "resolveFollowAction"
  | "advanceActiveCrmStage"
  | "snoozeActiveCrm"
  | "markActiveCrmHigh"
  | "movingCrmStage"
  | "savingCrmMeta"
  | "navIsCrm"
  | "filter"
  | "nextReply"
  | "openNextReply"
>;

export function InboxThreadActiveComposer(props: Props) {
  return <InboxComposer {...props} />;
}