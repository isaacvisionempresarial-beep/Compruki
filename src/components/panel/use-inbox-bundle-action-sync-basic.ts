"use client";

import { useEffect, type Dispatch, type SetStateAction } from "react";
import { bundleFromAction, type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";
import {
  useInboxBundleActionAlwaysEffect,
  useInboxBundleActionKeepEffect,
} from "@/components/panel/use-inbox-bundle-action-sync-basic-effects";

export function useInboxBundleActionSyncBasic({
  setBundle,
  setMobilePane,
  selectState,
  sendState,
  stageState,
  assignState,
  takeOverState,
  renameState,
  openState,
  readState,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  selectState: InboxActionState;
  sendState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  renameState: InboxActionState;
  openState: InboxActionState;
  readState: InboxActionState;
}) {
  useInboxBundleActionAlwaysEffect(selectState, setBundle);
  useInboxBundleActionKeepEffect(sendState, setBundle);
  useInboxBundleActionKeepEffect(stageState, setBundle);
  useInboxBundleActionKeepEffect(assignState, setBundle);
  useInboxBundleActionKeepEffect(takeOverState, setBundle);
  useInboxBundleActionKeepEffect(renameState, setBundle);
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
