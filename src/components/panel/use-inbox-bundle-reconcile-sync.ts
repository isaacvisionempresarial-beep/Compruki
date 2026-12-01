"use client";

import { useEffect } from "react";
import { mergeInboxBundleReconcile } from "@/components/panel/use-inbox-bundle-reconcile-merge";
import type { UseInboxBundleReconcileSyncProps } from "@/components/panel/use-inbox-bundle-reconcile-sync-props";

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
}: UseInboxBundleReconcileSyncProps) {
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