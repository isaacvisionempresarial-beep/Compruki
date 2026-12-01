"use client";

import { InboxThreadHeaderFollow } from "@/components/panel/inbox-thread-header-follow";
import { InboxThreadHeaderToolbar } from "@/components/panel/inbox-thread-header-toolbar";
import type { InboxThreadHeaderProps } from "@/components/panel/inbox-thread-header-props";

export function InboxThreadHeader(props: InboxThreadHeaderProps) {
  return (
    <header className="shrink-0 space-y-1 border-b border-line px-2 py-1.5">
      <InboxThreadHeaderToolbar
        active={props.active}
        setMobilePane={props.setMobilePane}
        renameAction={props.renameAction}
        renaming={props.renaming}
        copyActivePhone={props.copyActivePhone}
        phoneCopied={props.phoneCopied}
        assignAction={props.assignAction}
        assigning={props.assigning}
        assigneeName={props.assigneeName}
        activeFollowup={props.activeFollowup}
        assignees={props.assignees}
        actorUserId={props.actorUserId}
        takeOverAction={props.takeOverAction}
        takingOver={props.takingOver}
        filter={props.filter}
        stageAction={props.stageAction}
        staging={props.staging}
        crmById={props.crmById}
        phoneKey={props.phoneKey}
      />
      {!props.activeFollowup ? (
        <InboxThreadHeaderFollow
          active={props.active}
          followAction={props.followAction}
          following={props.following}
        />
      ) : null}
    </header>
  );
}