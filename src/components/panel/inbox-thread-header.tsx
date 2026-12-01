"use client";

import { InboxThreadHeaderFollow } from "@/components/panel/inbox-thread-header-follow";
import { InboxThreadHeaderToolbar } from "@/components/panel/inbox-thread-header-toolbar";
import type { InboxThreadHeaderProps } from "@/components/panel/inbox-thread-header-props";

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
}: InboxThreadHeaderProps) {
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
