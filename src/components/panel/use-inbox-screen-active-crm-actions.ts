"use client";

import { useInboxCrm } from "@/components/panel/use-inbox-crm";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type PhoneFollowupChip } from "@/lib/crm-contacts";
import { type InboxFilterId as FilterId } from "@/lib/inbox-shared";
import type { Dispatch, MutableRefObject, SetStateAction } from "react";

export type UseInboxScreenActiveCrmActionsInput = {
  activeId: string | null;
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip | null;
  messages: InboxMessage[];
  filter: FilterId;
  actorUserId: string;
  following: boolean;
  savingCrmMeta: boolean;
  movingCrmStage: boolean;
  followAction: (formData: FormData) => void;
  crmMetaAction: (formData: FormData) => void;
  crmStageAction: (formData: FormData) => void;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmQueueAdvanceRef: MutableRefObject<
    (state: InboxActionState, mode: "resolve" | "triage") => void
  >;
  setCrmFocusId: Dispatch<SetStateAction<string | null>>;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  openCrmQueue: (conversationId: string, preferFilter?: FilterId) => void;
};

export function useInboxScreenActiveCrmActions(input: UseInboxScreenActiveCrmActionsInput) {
  return useInboxCrm({ ...input });
}