import { InboxComposerFormSendFeedback } from "@/components/panel/inbox-composer-form-send-feedback";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";

export function InboxComposerFormBodyFeedback(props: InboxComposerFormProps) {
  return (
    <InboxComposerFormSendFeedback
      sendError={props.sendState.error}
      sendOk={props.sendState.ok}
      active={props.active}
      activeFollowup={props.activeFollowup}
      following={props.following}
      createCrmHoy={props.createCrmHoy}
      createCrmTomorrow={props.createCrmTomorrow}
      resolvingFollow={props.resolvingFollow}
      resolveFollowAction={props.resolveFollowAction}
      advanceActiveCrmStage={props.advanceActiveCrmStage}
      snoozeActiveCrm={props.snoozeActiveCrm}
      markActiveCrmHigh={props.markActiveCrmHigh}
      movingCrmStage={props.movingCrmStage}
      savingCrmMeta={props.savingCrmMeta}
      navIsCrm={props.navIsCrm}
      filter={props.filter}
      nextReply={props.nextReply}
      openNextReply={props.openNextReply}
    />
  );
}