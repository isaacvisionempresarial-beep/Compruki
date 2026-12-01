"use client";

import { InboxScreenArrivalNotice } from "@/components/panel/inbox-screen-notices-arrival";
import { InboxScreenNoticesFeedback } from "@/components/panel/inbox-screen-notices-feedback";
import type { InboxScreenNoticesProps } from "@/components/panel/inbox-screen-notices-props";

export function InboxScreenNotices({
  arrivalNotice,
  setArrivalNotice,
  setFilter,
  openConversation,
  ...feedback
}: InboxScreenNoticesProps) {
  return (
    <>
      <InboxScreenNoticesFeedback {...feedback} />
      {arrivalNotice ? (
        <InboxScreenArrivalNotice
          arrivalNotice={arrivalNotice}
          setArrivalNotice={setArrivalNotice}
          setFilter={setFilter}
          openConversation={openConversation}
        />
      ) : null}
    </>
  );
}