"use client";

import { useActionState } from "react";
import { inboxEmptyState as empty } from "@/lib/inbox-shared";
import {
  draftInboxReplyAction,
  renameInboxContactAction,
  signalInboxTypingAction,
} from "@/server/whatsapp-inbox-actions";

export function useInboxActionsCoreCompose() {
  const [renameState, renameAction, renaming] = useActionState(renameInboxContactAction, empty);
  const [, typingAction] = useActionState(signalInboxTypingAction, empty);
  const [draftState, draftAction, drafting] = useActionState(draftInboxReplyAction, empty);
  return { renameState, renameAction, renaming, typingAction, draftState, draftAction, drafting };
}