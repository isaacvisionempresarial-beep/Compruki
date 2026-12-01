export const INBOX_SCREEN_SESSION_ACTION_KEYS = [
  "selectState", "selectAction",
  "sendState", "sendAction", "sending",
  "stageState", "stageAction", "staging",
  "assignState", "assignAction", "assigning",
  "takeOverState", "takeOverAction", "takingOver",
  "followState", "followAction", "following",
  "openState", "openAction", "opening",
  "readState", "readAction", "markingRead",
  "renameState", "renameAction", "renaming",
  "typingAction",
  "draftState", "draftAction", "drafting",
  "resolveFollowState", "resolveFollowAction", "resolvingFollow",
  "crmStageState", "crmStageAction", "movingCrmStage",
  "crmMetaState", "crmMetaAction", "savingCrmMeta",
  "crmNoteState", "crmNoteAction", "savingCrmNote",
] as const;

export type InboxScreenSessionActionKey = (typeof INBOX_SCREEN_SESSION_ACTION_KEYS)[number];
