import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";

export type InboxThreadHeaderToolbarAssignProps = Pick<
  InboxThreadHeaderToolbarProps,
  | "active"
  | "assignAction"
  | "assigning"
  | "assigneeName"
  | "activeFollowup"
  | "assignees"
  | "actorUserId"
  | "takeOverAction"
  | "takingOver"
  | "filter"
>;