"use client";

import { InboxComposerSendSuccessNext } from "@/components/panel/inbox-composer-send-success-next";
import { InboxComposerSendSuccessBody } from "@/components/panel/inbox-composer-send-success-body";
import type { InboxComposerSendSuccessProps } from "@/components/panel/inbox-composer-send-success-props";

export function InboxComposerSendSuccess(props: InboxComposerSendSuccessProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <p className="text-[11px] leading-4 text-success">{props.okMessage}</p>
      <InboxComposerSendSuccessBody {...props} />
      <InboxComposerSendSuccessNext
        active={props.active}
        nextReply={props.nextReply}
        filter={props.filter}
        navIsCrm={props.navIsCrm}
        openNextReply={props.openNextReply}
      />
    </div>
  );
}