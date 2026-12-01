"use client";

import { InboxComposerSendSuccess } from "@/components/panel/inbox-composer-send-success";
import type { InboxComposerFormSendFeedbackProps } from "@/components/panel/inbox-composer-form-send-feedback-props";

export function InboxComposerFormSendFeedback({
  sendError,
  sendOk,
  active,
  activeFollowup,
  following,
  createCrmHoy,
  createCrmTomorrow,
  resolvingFollow,
  resolveFollowAction,
  advanceActiveCrmStage,
  snoozeActiveCrm,
  markActiveCrmHigh,
  movingCrmStage,
  savingCrmMeta,
  navIsCrm,
  filter,
  nextReply,
  openNextReply,
}: InboxComposerFormSendFeedbackProps) {
  return (
    <>
      {sendError ? (
        <p className="text-[11px] leading-4 text-danger">{sendError}</p>
      ) : null}
      {sendOk ? (
        <InboxComposerSendSuccess
          okMessage={sendOk}
          active={active}
          activeFollowup={activeFollowup}
          following={following}
          createCrmHoy={createCrmHoy}
          createCrmTomorrow={createCrmTomorrow}
          resolvingFollow={resolvingFollow}
          resolveFollowAction={resolveFollowAction}
          advanceActiveCrmStage={advanceActiveCrmStage}
          snoozeActiveCrm={snoozeActiveCrm}
          markActiveCrmHigh={markActiveCrmHigh}
          movingCrmStage={movingCrmStage}
          savingCrmMeta={savingCrmMeta}
          navIsCrm={navIsCrm}
          filter={filter}
          nextReply={nextReply}
          openNextReply={openNextReply}
        />
      ) : null}
    </>
  );
}
