import type { InboxScreenNoticesProps } from "@/components/panel/inbox-screen-notices-props";

export type InboxScreenArrivalNoticeProps = Pick<
  InboxScreenNoticesProps,
  "setArrivalNotice" | "setFilter" | "openConversation"
> & {
  arrivalNotice: NonNullable<InboxScreenNoticesProps["arrivalNotice"]>;
};