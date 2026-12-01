"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { mergeInboxBundleReconcile } from "@/components/panel/use-inbox-bundle-reconcile-merge";

export function useInboxBundleReconcileSync({
  setBundle,
  initialConversations,
  initialMessages,
  initialActiveId,
  initialActiveOrders,
  initialActiveOrderExtra,
  initialActiveFollowup,
  initialActiveFollowups,
  initialCrmById,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  initialConversations: InboxConversation[];
  initialMessages: InboxMessage[];
  initialActiveId: string | null;
  initialActiveOrders: PhoneOrderChip[];
  initialActiveOrderExtra: number;
  initialActiveFollowup: PhoneFollowupChip | null;
  initialActiveFollowups: PhoneFollowupChip[];
  initialCrmById: Record<string, PhoneFollowupChip>;
}) {
  useEffect(() => {
    setBundle((prev) =>
      mergeInboxBundleReconcile(prev, {
        initialConversations,
        initialMessages,
        initialActiveId,
        initialActiveOrders,
        initialActiveOrderExtra,
        initialActiveFollowup,
        initialActiveFollowups,
        initialCrmById,
      }),
    );
  }, [
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
    setBundle,
  ]);
}
