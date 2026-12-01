"use client";

import { useRef, useState } from "react";
import { type PhoneFollowupChip, type PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

export type UseInboxScreenSessionBundleStateInput = {
  initialConversations: InboxConversation[];
  initialActiveId: string | null;
  initialMessages: InboxMessage[];
  initialActiveOrders?: PhoneOrderChip[];
  initialActiveOrderExtra?: number;
  initialActiveFollowup?: PhoneFollowupChip | null;
  initialActiveFollowups?: PhoneFollowupChip[];
  initialCrmById?: Record<string, PhoneFollowupChip>;
};

export function useInboxScreenSessionBundleState({
  initialConversations,
  initialActiveId,
  initialMessages,
  initialActiveOrders = [],
  initialActiveOrderExtra = 0,
  initialActiveFollowup = null,
  initialActiveFollowups = [],
  initialCrmById = {},
}: UseInboxScreenSessionBundleStateInput) {
  // Última acción gana: antes sendState “pegaba” el hilo y no dejaba cambiar de chat.
  const [bundle, setBundle] = useState<InboxBundle>({
    conversations: initialConversations,
    activeId: initialActiveId,
    messages: initialMessages,
    activeOrders: initialActiveOrders,
    activeOrderExtra: initialActiveOrderExtra,
    activeFollowup: initialActiveFollowup,
    activeFollowups:
      initialActiveFollowups.length > 0
        ? initialActiveFollowups
        : initialActiveFollowup
          ? [initialActiveFollowup]
          : [],
    crmById: initialCrmById,
    ordersForId: initialActiveId,
  });
  const [crmFocusId, setCrmFocusId] = useState<string | null>(
    initialActiveFollowup?.id ?? initialActiveFollowups[0]?.id ?? null,
  );
  const crmQueueAdvanceRef = useRef<(state: InboxActionState, mode: "resolve" | "triage") => void>(
    () => {},
  );
  const crmTriageAdvanceIntentRef = useRef(false);

  return {
    bundle,
    setBundle,
    crmFocusId,
    setCrmFocusId,
    crmQueueAdvanceRef,
    crmTriageAdvanceIntentRef,
  };
}