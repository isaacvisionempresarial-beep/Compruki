"use client";

import { useInboxBundleActionSyncCrmMeta } from "@/components/panel/use-inbox-bundle-action-sync-crm-meta";
import { useInboxBundleActionSyncCrmResolve } from "@/components/panel/use-inbox-bundle-action-sync-crm-resolve";
import { useInboxBundleActionSyncCrmStage } from "@/components/panel/use-inbox-bundle-action-sync-crm-stage";
import type { UseInboxBundleActionSyncCrmProps } from "@/components/panel/use-inbox-bundle-action-sync-crm-props";

export function useInboxBundleActionSyncCrm(props: UseInboxBundleActionSyncCrmProps) {
  useInboxBundleActionSyncCrmResolve(props);
  useInboxBundleActionSyncCrmStage(props);
  useInboxBundleActionSyncCrmMeta(props); }
