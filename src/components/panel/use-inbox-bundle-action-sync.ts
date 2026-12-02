"use client";

import { useInboxBundleActionSyncBasic } from "@/components/panel/use-inbox-bundle-action-sync-basic";
import { useInboxBundleActionSyncCrm } from "@/components/panel/use-inbox-bundle-action-sync-crm";
import type { UseInboxBundleActionSyncInput } from "@/components/panel/use-inbox-bundle-action-sync-types";

/** Aplica cada `*State` de acciones de servidor al bundle local. */
export function useInboxBundleActionSync(input: UseInboxBundleActionSyncInput) {
  useInboxBundleActionSyncBasic(input);
  useInboxBundleActionSyncCrm(input);
}
