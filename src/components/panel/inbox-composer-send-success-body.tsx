"use client";

import { InboxComposerSendSuccessCrmActive } from "@/components/panel/inbox-composer-send-success-crm-active";
import { InboxComposerSendSuccessCrmCreate } from "@/components/panel/inbox-composer-send-success-crm-create";
import type { InboxComposerSendSuccessProps } from "@/components/panel/inbox-composer-send-success-props";

export function InboxComposerSendSuccessBody(props: InboxComposerSendSuccessProps) {
  if (!props.activeFollowup) {
    return (
      <InboxComposerSendSuccessCrmCreate
        following={props.following}
        createCrmHoy={props.createCrmHoy}
        createCrmTomorrow={props.createCrmTomorrow}
      />
    );
  }
  return (
    <InboxComposerSendSuccessCrmActive
      active={props.active}
      activeFollowup={props.activeFollowup}
      resolvingFollow={props.resolvingFollow}
      resolveFollowAction={props.resolveFollowAction}
      advanceActiveCrmStage={props.advanceActiveCrmStage}
      snoozeActiveCrm={props.snoozeActiveCrm}
      markActiveCrmHigh={props.markActiveCrmHigh}
      movingCrmStage={props.movingCrmStage}
      savingCrmMeta={props.savingCrmMeta}
    />
  );
}