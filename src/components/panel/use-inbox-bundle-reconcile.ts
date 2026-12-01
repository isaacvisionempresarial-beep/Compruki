"use client";

import { useInboxBundleReconcileRepoll } from "@/components/panel/use-inbox-bundle-reconcile-repoll";
import { useInboxBundleReconcileSync } from "@/components/panel/use-inbox-bundle-reconcile-sync";
import type { UseInboxBundleReconcileProps } from "@/components/panel/use-inbox-bundle-reconcile-props";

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
}: UseInboxBundleReconcileProps) {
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