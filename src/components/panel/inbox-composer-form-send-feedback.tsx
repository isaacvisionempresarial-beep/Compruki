"use client";

import { type FollowupStageId } from "@/lib/crm-pipeline";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxComposerSendSuccess } from "@/components/panel/inbox-composer-send-success";

type ActionFn = (payload: FormData) => void;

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
}: {
  sendError: string | null;
  sendOk: string | null;
  active: InboxConversation;
  activeFollowup: PhoneFollowupChip | null;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  resolvingFollow: boolean;
  resolveFollowAction: ActionFn;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  movingCrmStage: boolean;
  savingCrmMeta: boolean;
  navIsCrm: boolean;
  filter: InboxFilterId;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
}) {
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