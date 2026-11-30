"use client";

import { InboxCrmStrip } from "@/components/panel/inbox-crm-strip";
import type { InboxThreadActiveProps } from "@/components/panel/inbox-thread-props";

type Props = Pick<
  InboxThreadActiveProps,
  | "active"
  | "contextReady"
  | "activeFollowup"
  | "openFollowups"
  | "cycleCrmFollowup"
  | "crmById"
  | "crmStageAction"
  | "movingCrmStage"
  | "crmTriageAdvanceIntentRef"
  | "crmNoteAction"
  | "savingCrmNote"
  | "resolveFollowAction"
  | "resolvingFollow"
  | "crmMetaAction"
  | "savingCrmMeta"
  | "advanceActiveCrmStage"
  | "snoozeActiveCrm"
  | "markActiveCrmHigh"
  | "assignees"
  | "actorUserId"
  | "assigneeName"
  | "shownOrders"
  | "extraOrders"
  | "phoneKey"
  | "following"
  | "createCrmHoy"
  | "createCrmTomorrow"
>;

export function InboxThreadActiveCrm(props: Props) {
  return <InboxCrmStrip {...props} />;
}