import type { BuildInboxScreenLayoutThreadCrmInput } from "@/components/panel/build-inbox-screen-layout-thread-crm-types";

export function inboxThreadCrmActionFields({ actorUserId, assignees, session, navigation }: BuildInboxScreenLayoutThreadCrmInput) { const { actions } = session;
  return {
    setMobilePane: session.setMobilePane, renameAction: actions.renameAction, renaming: actions.renaming,
    assignAction: actions.assignAction, assigning: actions.assigning, assigneeName: navigation.assigneeName, assignees, actorUserId,
    takeOverAction: actions.takeOverAction, takingOver: actions.takingOver, filter: session.filter,
    stageAction: actions.stageAction, staging: actions.staging, followAction: actions.followAction, following: actions.following,
    crmById: session.crmById, crmStageAction: actions.crmStageAction, movingCrmStage: actions.movingCrmStage,
    crmTriageAdvanceIntentRef: session.crmTriageAdvanceIntentRef, crmNoteAction: actions.crmNoteAction, savingCrmNote: actions.savingCrmNote,
    resolveFollowAction: actions.resolveFollowAction, resolvingFollow: actions.resolvingFollow,
    crmMetaAction: actions.crmMetaAction, savingCrmMeta: actions.savingCrmMeta,
    navIsCrm: navigation.navIsCrm, nextReply: navigation.nextReply ?? null, openNextReply: navigation.openNextReply,
  };
}
