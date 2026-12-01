import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

export type InboxThreadHeaderToolbarAssignSelectProps = Pick<
  InboxThreadHeaderToolbarProps,
  "active" | "assignAction" | "assigning" | "assigneeName" | "activeFollowup" | "assignees" | "actorUserId"
>;