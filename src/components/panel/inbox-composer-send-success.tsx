"use client";

import { type FollowupStageId } from "@/lib/crm-pipeline";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import { InboxComposerSendSuccessCrmActive } from "@/components/panel/inbox-composer-send-success-crm-active";
import { InboxComposerSendSuccessCrmCreate } from "@/components/panel/inbox-composer-send-success-crm-create";
import { InboxComposerSendSuccessNext } from "@/components/panel/inbox-composer-send-success-next";

type ActionFn = (payload: FormData) => void;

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
}: {
  okMessage: string;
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