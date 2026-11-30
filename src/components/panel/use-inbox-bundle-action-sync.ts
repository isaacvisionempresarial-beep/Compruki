"use client";

import { useEffect, type Dispatch, type MutableRefObject, type SetStateAction } from "react";
import { bundleFromAction, type InboxBundle } from "@/lib/inbox-shared";
import type { InboxActionState } from "@/server/whatsapp-inbox-actions";

/** Aplica cada `*State` de acciones de servidor al bundle local. */
export function useInboxBundleActionSync({
  setBundle,
  setMobilePane,
  crmQueueAdvanceRef,
  crmTriageAdvanceIntentRef,
  selectState,
  sendState,
  stageState,
  assignState,
  takeOverState,
  followState,
  resolveFollowState,
  crmStageState,
  crmMetaState,
  crmNoteState,
  renameState,
  openState,
  readState,
}: {
  setBundle: Dispatch<SetStateAction<InboxBundle>>;
  setMobilePane: Dispatch<SetStateAction<"list" | "thread">>;
  crmQueueAdvanceRef: MutableRefObject<(state: InboxActionState, mode: "resolve" | "triage") => void>;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  selectState: InboxActionState;
  sendState: InboxActionState;
  stageState: InboxActionState;
  assignState: InboxActionState;
  takeOverState: InboxActionState;
  followState: InboxActionState;
  resolveFollowState: InboxActionState;
  crmStageState: InboxActionState;
  crmMetaState: InboxActionState;
  crmNoteState: InboxActionState;
  renameState: InboxActionState;
  openState: InboxActionState;
  readState: InboxActionState;
}) {
  useEffect(() => {
    if (!selectState.activeId && !selectState.conversations.length) return;
    setBundle((prev) => bundleFromAction(prev, selectState, "always"));
  }, [selectState, setBundle]);

  useEffect(() => {
    if (!sendState.activeId && !sendState.ok && !sendState.error) return;
    setBundle((prev) => bundleFromAction(prev, sendState, "keep"));
  }, [sendState, setBundle]);

  useEffect(() => {
    if (!stageState.activeId && !stageState.ok && !stageState.error) return;
    setBundle((prev) => bundleFromAction(prev, stageState, "keep"));
  }, [stageState, setBundle]);

  useEffect(() => {
    if (!assignState.activeId && !assignState.ok && !assignState.error) return;
    setBundle((prev) => bundleFromAction(prev, assignState, "keep"));
  }, [assignState, setBundle]);

  useEffect(() => {
    if (!takeOverState.activeId && !takeOverState.ok && !takeOverState.error) return;
    setBundle((prev) => bundleFromAction(prev, takeOverState, "keep"));
  }, [takeOverState, setBundle]);

  useEffect(() => {
    if (!followState.activeId && !followState.ok && !followState.error) return;
    setBundle((prev) => bundleFromAction(prev, followState, "keep"));
  }, [followState, setBundle]);

  useEffect(() => {
    if (!resolveFollowState.activeId && !resolveFollowState.ok && !resolveFollowState.error) return;
    setBundle((prev) => bundleFromAction(prev, resolveFollowState, "keep"));
    if (resolveFollowState.ok) {
      crmQueueAdvanceRef.current(resolveFollowState, "resolve");
    }
  }, [resolveFollowState, setBundle, crmQueueAdvanceRef]);

  useEffect(() => {
    if (!crmStageState.activeId && !crmStageState.ok && !crmStageState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmStageState, "keep"));
    if (crmStageState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmStageState, "triage");
    } else if (crmStageState.ok || crmStageState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmStageState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);

  useEffect(() => {
    if (!crmMetaState.activeId && !crmMetaState.ok && !crmMetaState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmMetaState, "keep"));
    if (crmMetaState.ok && crmTriageAdvanceIntentRef.current) {
      crmTriageAdvanceIntentRef.current = false;
      crmQueueAdvanceRef.current(crmMetaState, "triage");
    } else if (crmMetaState.ok || crmMetaState.error) {
      crmTriageAdvanceIntentRef.current = false;
    }
  }, [crmMetaState, setBundle, crmQueueAdvanceRef, crmTriageAdvanceIntentRef]);

  useEffect(() => {
    if (!crmNoteState.activeId && !crmNoteState.ok && !crmNoteState.error) return;
    setBundle((prev) => bundleFromAction(prev, crmNoteState, "keep"));
  }, [crmNoteState, setBundle]);

  useEffect(() => {
    if (!renameState.activeId && !renameState.ok && !renameState.error) return;
    setBundle((prev) => bundleFromAction(prev, renameState, "keep"));
  }, [renameState, setBundle]);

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