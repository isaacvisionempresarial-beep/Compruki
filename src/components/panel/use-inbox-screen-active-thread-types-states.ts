import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type UseInboxScreenActiveThreadStateFields = {
  selectState: InboxActionState;
  sendState: InboxActionState;
  draftState: InboxActionState;
  openState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  renameState: InboxActionState;
  followState: InboxActionState;
  readState: InboxActionState;
  typingAction: (formData: FormData) => void;
  followAction: (formData: FormData) => void; };