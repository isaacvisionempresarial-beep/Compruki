"use client";

import { InboxComposerSendSuccessCrmActive } from "@/components/panel/inbox-composer-send-success-crm-active";
import { InboxComposerSendSuccessCrmCreate } from "@/components/panel/inbox-composer-send-success-crm-create";
import { InboxComposerSendSuccessNext } from "@/components/panel/inbox-composer-send-success-next";
import type { InboxComposerSendSuccessProps } from "@/components/panel/inbox-composer-send-success-props";

export function InboxComposerSendSuccess({
  okMessage,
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
}: InboxComposerSendSuccessProps) {
  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <p className="text-[11px] leading-4 text-success">{okMessage}</p>
      {!activeFollowup ? (
        <InboxComposerSendSuccessCrmCreate
          following={following}
          createCrmHoy={createCrmHoy}
          createCrmTomorrow={createCrmTomorrow}
        />
      ) : (
        <InboxComposerSendSuccessCrmActive
          active={active}
          activeFollowup={activeFollowup}
          resolvingFollow={resolvingFollow}
          resolveFollowAction={resolveFollowAction}
          advanceActiveCrmStage={advanceActiveCrmStage}
          snoozeActiveCrm={snoozeActiveCrm}
          markActiveCrmHigh={markActiveCrmHigh}
          movingCrmStage={movingCrmStage}
          savingCrmMeta={savingCrmMeta}
        />
      )}
      <InboxComposerSendSuccessNext
        active={active}
        nextReply={nextReply}
        filter={filter}
        navIsCrm={navIsCrm}
        openNextReply={openNextReply}
      />
    </div>
  );
}
