"use client";

import { InboxComposer } from "@/components/panel/inbox-composer";
import { InboxCrmStrip } from "@/components/panel/inbox-crm-strip";
import { InboxThreadHeader } from "@/components/panel/inbox-thread-header";
import { InboxThreadMessages } from "@/components/panel/inbox-thread-messages";
import { InboxThreadTools } from "@/components/panel/inbox-thread-tools";
import type { Dispatch, MutableRefObject, RefObject, SetStateAction } from "react";
import { type FollowupStageId } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import {
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { type InboxFilterId } from "@/lib/inbox-shared";
import type { InboxConversation, InboxMessage } from "@/server/whatsapp-inbox";
import type {
  InboxActionState,
  InboxAssignee,
  InboxTemplateOption,
} from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export function InboxThreadPanel({
  activeId,
  mobilePane,
  setMobilePane,
  active,
  renameAction,
  renaming,
  copyActivePhone,
  phoneCopied,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
  takeOverAction,
  takingOver,
  filter,
  stageAction,
  staging,
  followAction,
  following,
  createCrmHoy,
  createCrmTomorrow,
  contextReady,
  shownOrders,
  extraOrders,
  phoneKey,
  openFollowups,
  cycleCrmFollowup,
  crmById,
  crmStageAction,
  movingCrmStage,
  crmTriageAdvanceIntentRef,
  crmNoteAction,
  savingCrmNote,
  resolveFollowAction,
  resolvingFollow,
  crmMetaAction,
  savingCrmMeta,
  advanceActiveCrmStage,
  snoozeActiveCrm,
  markActiveCrmHigh,
  threadQuery,
  setThreadQuery,
  messages,
  failedCount,
  showFailed,
  setShowFailed,
  threadRef,
  threadMessages,
  brokenMediaIds,
  setBrokenMediaIds,
  copyMessageBody,
  copiedMsgId,
  deliveryMark,
  withinCustomerWindow,
  customerWindow,
  sendAction,
  sending,
  sendState,
  draft,
  setDraft,
  composerKey,
  composerRef,
  maybeSignalTyping,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
  templatePositions,
  templateVarValues,
  setTemplateVarValues,
  templateValuesJoined,
  businessPhoneLabel,
  draftAction,
  drafting,
  navIsCrm,
  nextReply,
  openNextReply,
}: {
  activeId: string | null;
  mobilePane: "list" | "thread";
  setMobilePane: (pane: "list" | "thread") => void;
  active: InboxConversation | null;
  renameAction: ActionFn;
  renaming: boolean;
  copyActivePhone: () => void | Promise<void>;
  phoneCopied: boolean;
  assignAction: ActionFn;
  assigning: boolean;
  assigneeName: (userId: string) => string;
  activeFollowup: PhoneFollowupChip | null;
  assignees: InboxAssignee[];
  actorUserId: string;
  takeOverAction: ActionFn;
  takingOver: boolean;
  filter: InboxFilterId;
  stageAction: ActionFn;
  staging: boolean;
  followAction: ActionFn;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  contextReady: boolean;
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmById: Record<string, PhoneFollowupChip>;
  crmStageAction: ActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: ActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: ActionFn;
  resolvingFollow: boolean;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  threadQuery: string;
  setThreadQuery: (value: string) => void;
  messages: InboxMessage[];
  failedCount: number;
  showFailed: boolean;
  setShowFailed: Dispatch<SetStateAction<boolean>>;
  threadRef: RefObject<HTMLDivElement | null>;
  threadMessages: InboxMessage[];
  brokenMediaIds: Record<string, true>;
  setBrokenMediaIds: Dispatch<SetStateAction<Record<string, true>>>;
  copyMessageBody: (messageId: string, body: string) => void | Promise<void>;
  copiedMsgId: string | null;
  deliveryMark: (status: string, outbound: boolean, detail?: string) => { text: string; title: string; className: string } | null;
  withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean };
  sendAction: ActionFn;
  sending: boolean;
  sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  businessPhoneLabel: string;
  draftAction: ActionFn;
  drafting: boolean;
  navIsCrm: boolean;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
}) {
  return (
<section
  className={cx(
    "elevate-1 min-h-0 flex-col overflow-hidden rounded-[12px] border border-line bg-card",
    !activeId || mobilePane === "list" ? "hidden lg:flex" : "flex",
  )}
>
  {!active ? (
    <p className="m-auto px-4 text-sm text-muted">Elige un chat.</p>
  ) : (
    <>
      <InboxThreadHeader
        active={active}
        setMobilePane={setMobilePane}
        renameAction={renameAction}
        renaming={renaming}
        copyActivePhone={copyActivePhone}
        phoneCopied={phoneCopied}
        assignAction={assignAction}
        assigning={assigning}
        assigneeName={assigneeName}
        activeFollowup={activeFollowup}
        assignees={assignees}
        actorUserId={actorUserId}
        takeOverAction={takeOverAction}
        takingOver={takingOver}
        filter={filter}
        stageAction={stageAction}
        staging={staging}
        followAction={followAction}
        following={following}
        crmById={crmById}
        phoneKey={phoneKey}
      />

      <InboxCrmStrip
        active={active}
        contextReady={contextReady}
        activeFollowup={activeFollowup}
        openFollowups={openFollowups}
        cycleCrmFollowup={cycleCrmFollowup}
        crmById={crmById}
        crmStageAction={crmStageAction}
        movingCrmStage={movingCrmStage}
        crmTriageAdvanceIntentRef={crmTriageAdvanceIntentRef}
        crmNoteAction={crmNoteAction}
        savingCrmNote={savingCrmNote}
        resolveFollowAction={resolveFollowAction}
        resolvingFollow={resolvingFollow}
        crmMetaAction={crmMetaAction}
        savingCrmMeta={savingCrmMeta}
        advanceActiveCrmStage={advanceActiveCrmStage}
        snoozeActiveCrm={snoozeActiveCrm}
        markActiveCrmHigh={markActiveCrmHigh}
        assignees={assignees}
        actorUserId={actorUserId}
        assigneeName={assigneeName}
        shownOrders={shownOrders}
        extraOrders={extraOrders}
        phoneKey={phoneKey}
        following={following}
        createCrmHoy={createCrmHoy}
        createCrmTomorrow={createCrmTomorrow}
      />

      <InboxThreadTools
        threadQuery={threadQuery}
        setThreadQuery={setThreadQuery}
        messages={messages}
        threadMessages={threadMessages}
      />

      <InboxThreadMessages
        threadRef={threadRef}
        threadQuery={threadQuery}
        messages={messages}
        threadMessages={threadMessages}
        failedCount={failedCount}
        showFailed={showFailed}
        setShowFailed={setShowFailed}
        brokenMediaIds={brokenMediaIds}
        setBrokenMediaIds={setBrokenMediaIds}
        copyMessageBody={copyMessageBody}
        copiedMsgId={copiedMsgId}
        deliveryMark={deliveryMark}
        withinCustomerWindow={withinCustomerWindow}
        setDraft={setDraft}
        composerRef={composerRef}
      />

      <InboxComposer
        active={active}
        withinCustomerWindow={withinCustomerWindow}
        customerWindow={customerWindow}
        businessPhoneLabel={businessPhoneLabel}
        sendAction={sendAction}
        sending={sending}
        sendState={sendState}
        draft={draft}
        setDraft={setDraft}
        composerKey={composerKey}
        composerRef={composerRef}
        maybeSignalTyping={maybeSignalTyping}
        draftAction={draftAction}
        drafting={drafting}
        quickCategory={quickCategory}
        setQuickCategory={setQuickCategory}
        quickReplyId={quickReplyId}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
        shownOrders={shownOrders}
        templates={templates}
        templateKey={templateKey}
        setTemplateKey={setTemplateKey}
        selectedTemplate={selectedTemplate}
        templatePositions={templatePositions}
        templateVarValues={templateVarValues}
        setTemplateVarValues={setTemplateVarValues}
        templateValuesJoined={templateValuesJoined}
        activeFollowup={activeFollowup}
        following={following}
        createCrmHoy={createCrmHoy}
        createCrmTomorrow={createCrmTomorrow}
        resolvingFollow={resolvingFollow}
        resolveFollowAction={resolveFollowAction}
        advanceActiveCrmStage={advanceActiveCrmStage}
        snoozeActiveCrm={snoozeActiveCrm}
        markActiveCrmHigh={markActiveCrmHigh}
        movingCrmStage={movingCrmStage}
        savingCrmMeta={savingCrmMeta}
        navIsCrm={navIsCrm}
        filter={filter}
        nextReply={nextReply}
        openNextReply={openNextReply}
      />
    </>
  )}
</section>
  );
}