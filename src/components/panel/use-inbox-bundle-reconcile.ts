"use client";

import type { Dispatch, MutableRefObject, SetStateAction } from "react";
import type { InboxBundle } from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import { useInboxBundleReconcileRepoll } from "@/components/panel/use-inbox-bundle-reconcile-repoll";
import { useInboxBundleReconcileSync } from "@/components/panel/use-inbox-bundle-reconcile-sync";

type SelectAction = (payload: FormData) => void;

/** Reconcilia props de servidor + repoll del hilo activo si cambió el preview. */
export function useInboxBundleReconcile({
  setBundle,
  initialConversations,
  initialMessages,
  initialActiveId,
  initialActiveOrders,
  initialActiveOrderExtra,
  initialActiveFollowup,
  initialActiveFollowups,
  initialCrmById,
  activeId,
  selectAction,
  activeStampRef,
  prevActiveForStampRef,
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
  activeId: string | null;
  selectAction: SelectAction;
  activeStampRef: MutableRefObject<string>;
  prevActiveForStampRef: MutableRefObject<string | null>;
}) {
  useInboxBundleReconcileSync({
    setBundle,
    initialConversations,
    initialMessages,
    initialActiveId,
    initialActiveOrders,
    initialActiveOrderExtra,
    initialActiveFollowup,
    initialActiveFollowups,
    initialCrmById,
  });

  useInboxBundleReconcileRepoll({
    initialConversations,
    activeId,
    selectAction,
    activeStampRef,
    prevActiveForStampRef,
  });
}