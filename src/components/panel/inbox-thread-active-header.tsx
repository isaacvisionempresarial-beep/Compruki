"use client";

import { InboxThreadHeader } from "@/components/panel/inbox-thread-header";
import type { InboxThreadActiveProps } from "@/components/panel/inbox-thread-props";

type Props = Pick<
  InboxThreadActiveProps,
  | "active"
  | "setMobilePane"
  | "renameAction"
  | "renaming"
  | "copyActivePhone"
  | "phoneCopied"
  | "assignAction"
  | "assigning"
  | "assigneeName"
  | "activeFollowup"
  | "assignees"
  | "actorUserId"
  | "takeOverAction"
  | "takingOver"
  | "filter"
  | "stageAction"
  | "staging"
  | "followAction"
  | "following"
  | "crmById"
  | "phoneKey"
>;

export function InboxThreadActiveHeader(props: Props) {
  return <InboxThreadHeader {...props} />;
}