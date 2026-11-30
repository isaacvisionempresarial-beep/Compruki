"use client";

import { InboxThreadHeaderFollow } from "@/components/panel/inbox-thread-header-follow";
import { InboxThreadHeaderToolbar } from "@/components/panel/inbox-thread-header-toolbar";
import type { InboxThreadActionFn } from "@/components/panel/inbox-thread-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

export function InboxThreadHeader({
  active,
  setMobilePane,
  renameAction,
  renaming,
  copyActivePhone,
  phoneCopied,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
  takeOverAction,
  takingOver,
  filter,
  stageAction,
  staging,
  followAction,
  following,
  crmById,
  phoneKey,
}: {
  active: InboxConversation;
  setMobilePane: (pane: "list" | "thread") => void;
  renameAction: InboxThreadActionFn;
  renaming: boolean;
  copyActivePhone: () => void | Promise<void>;
  phoneCopied: boolean;
  assignAction: InboxThreadActionFn;
  assigning: boolean;
  assigneeName: (userId: string) => string;
  activeFollowup: PhoneFollowupChip | null;
  assignees: InboxAssignee[];
  actorUserId: string;
  takeOverAction: InboxThreadActionFn;
  takingOver: boolean;
  filter: InboxFilterId;
  stageAction: InboxThreadActionFn;
  staging: boolean;
  followAction: InboxThreadActionFn;
  following: boolean;
  crmById: Record<string, PhoneFollowupChip>;
  phoneKey: string;
}) {
  return (
    <header className="shrink-0 space-y-1 border-b border-line px-2 py-1.5">
      <InboxThreadHeaderToolbar
        active={active}
        setMobilePane={setMobilePane}
        renameAction={renameAction}
        renaming={renaming}
        copyActivePhone={copyActivePhone}
        phoneCopied={phoneCopied}
        assignAction={assignAction}
        assigning={assigning}
        assigneeName={assigneeName}
        activeFollowup={activeFollowup}
        assignees={assignees}
        actorUserId={actorUserId}
        takeOverAction={takeOverAction}
        takingOver={takingOver}
        filter={filter}
        stageAction={stageAction}
        staging={staging}
        crmById={crmById}
        phoneKey={phoneKey}
      />

      {!activeFollowup ? (
        <InboxThreadHeaderFollow active={active} followAction={followAction} following={following} />
      ) : null}
    </header>
  );
}