"use client";

import { useEffect } from "react";
import { bundleFromAction } from "@/lib/inbox-shared";
import type { UseInboxBundleActionSyncBasicInput } from "@/components/panel/use-inbox-bundle-action-sync-basic-types";
import { useInboxBundleActionAlwaysEffect, useInboxBundleActionKeepEffect } from "@/components/panel/use-inbox-bundle-action-sync-basic-effects";

export function useInboxBundleActionSyncBasic({ setBundle, setMobilePane, selectState, sendState, stageState, assignState, takeOverState, renameState, openState, readState }: UseInboxBundleActionSyncBasicInput) {
  useInboxBundleActionAlwaysEffect(selectState, setBundle);
  useInboxBundleActionKeepEffect(sendState, setBundle); useInboxBundleActionKeepEffect(stageState, setBundle);
  useInboxBundleActionKeepEffect(assignState, setBundle); useInboxBundleActionKeepEffect(takeOverState, setBundle); useInboxBundleActionKeepEffect(renameState, setBundle);
  useEffect(() => {
    if (!openState.activeId && !openState.ok && !openState.error) return;
    setBundle((prev) => bundleFromAction(prev, openState, "always"));
    if (openState.activeId) setMobilePane("thread");
  }, [openState, setBundle, setMobilePane]);
  useEffect(() => {
    if (!readState.ok && !readState.error && !readState.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, readState, "keep"));
  }, [readState, setBundle]);
}
