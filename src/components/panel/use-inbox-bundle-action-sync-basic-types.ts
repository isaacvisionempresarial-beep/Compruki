import type { Dispatch, SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type UseInboxBundleActionSyncBasicInput = {
  setBundle: Dispatch<SetStateAction<InboxBundle>>; setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  selectState: InboxActionState; sendState: InboxActionState; stageState: InboxActionState;
  assignState: InboxActionState; takeOverState: InboxActionState; renameState: InboxActionState;
  openState: InboxActionState; readState: InboxActionState;
};
