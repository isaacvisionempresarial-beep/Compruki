"use client";

import type { InboxThreadCrmProps } from "@/components/panel/inbox-thread-props-crm";
import type { useInboxScreenActiveThread } from "@/components/panel/use-inbox-screen-active-thread";
import type { useInboxScreenNavigation } from "@/components/panel/use-inbox-screen-navigation";
import type { useInboxScreenSession } from "@/components/panel/use-inbox-screen-session";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type Session = ReturnType<typeof useInboxScreenSession>;
type Navigation = ReturnType<typeof useInboxScreenNavigation>;
type ActiveThread = ReturnType<typeof useInboxScreenActiveThread>;

export type BuildInboxScreenLayoutThreadCrmInput = {
  actorUserId: string;
  assignees: InboxAssignee[];
  session: Session;
  navigation: Navigation;
  activeThread: ActiveThread;
};

export function buildInboxScreenLayoutThreadCrm({
  actorUserId,
  assignees,
  session,
  navigation,
  activeThread,
}: BuildInboxScreenLayoutThreadCrmInput): InboxThreadCrmProps {
  const { actions } = session;

  return {
    setMobilePane: session.setMobilePane,
    renameAction: actions.renameAction,
    renaming: actions.renaming,
    copyActivePhone: activeThread.copyActivePhone,
    phoneCopied: activeThread.phoneCopied,
    assignAction: actions.assignAction,
    assigning: actions.assigning,
    assigneeName: navigation.assigneeName,
    activeFollowup: activeThread.activeFollowup,
    assignees,
    actorUserId,
    takeOverAction: actions.takeOverAction,
    takingOver: actions.takingOver,
    filter: session.filter,
    stageAction: actions.stageAction,
    staging: actions.staging,
    followAction: actions.followAction,
    following: actions.following,
    createCrmHoy: activeThread.createCrmHoy,
    createCrmTomorrow: activeThread.createCrmTomorrow,
    contextReady: activeThread.contextReady,
    shownOrders: activeThread.shownOrders,
    extraOrders: activeThread.extraOrders,
    phoneKey: activeThread.phoneKey,
    openFollowups: activeThread.openFollowups,
    cycleCrmFollowup: activeThread.cycleCrmFollowup,
    crmById: session.crmById,
    crmStageAction: actions.crmStageAction,
    movingCrmStage: actions.movingCrmStage,
    crmTriageAdvanceIntentRef: session.crmTriageAdvanceIntentRef,
    crmNoteAction: actions.crmNoteAction,
    savingCrmNote: actions.savingCrmNote,
    resolveFollowAction: actions.resolveFollowAction,
    resolvingFollow: actions.resolvingFollow,
    crmMetaAction: actions.crmMetaAction,
    savingCrmMeta: actions.savingCrmMeta,
    advanceActiveCrmStage: activeThread.advanceActiveCrmStage,
    snoozeActiveCrm: activeThread.snoozeActiveCrm,
    markActiveCrmHigh: activeThread.markActiveCrmHigh,
    navIsCrm: navigation.navIsCrm,
    nextReply: navigation.nextReply ?? null,
    openNextReply: navigation.openNextReply,
  };
}
