"use client";

import { InboxComposerFormCompose } from "@/components/panel/inbox-composer-form-compose";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";
import { InboxComposerFormSendFeedback } from "@/components/panel/inbox-composer-form-send-feedback";
import { InboxComposerTemplates } from "@/components/panel/inbox-composer-templates";

export function InboxComposerForm({
  active,
  withinCustomerWindow,
  sendAction,
  sending,
  sendState,
  draft,
  setDraft,
  composerKey,
  composerRef,
  maybeSignalTyping,
  draftAction,
  drafting,
  quickCategory,
  setQuickCategory,
  quickReplyId,
  setQuickReplyId,
  quickReplies,
  shownOrders,
  templates,
  templateKey,
  setTemplateKey,
  selectedTemplate,
  templatePositions,
  templateVarValues,
  setTemplateVarValues,
  templateValuesJoined,
  activeFollowup,
  following,
  createCrmHoy,
  createCrmTomorrow,
  resolvingFollow,
  resolveFollowAction,
  advanceActiveCrmStage,
  snoozeActiveCrm,
  markActiveCrmHigh,
  movingCrmStage,
  savingCrmMeta,
  navIsCrm,
  filter,
  nextReply,
  openNextReply,
}: InboxComposerFormProps) {
  return (
    <form action={sendAction} className="flex flex-col gap-1.5">
      <input type="hidden" name="conversationId" value={active.id} />
      <InboxComposerFormCompose
        active={active}
        withinCustomerWindow={withinCustomerWindow}
        draft={draft}
        setDraft={setDraft}
        composerKey={composerKey}
        composerRef={composerRef}
        maybeSignalTyping={maybeSignalTyping}
        drafting={drafting}
        draftAction={draftAction}
        quickCategory={quickCategory}
        setQuickCategory={setQuickCategory}
        quickReplyId={quickReplyId}
        setQuickReplyId={setQuickReplyId}
        quickReplies={quickReplies}
        shownOrders={shownOrders}
        sending={sending}
      />
      <InboxComposerFormSendFeedback
        sendError={sendState.error}
        sendOk={sendState.ok}
        active={active}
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
      <InboxComposerTemplates
        withinCustomerWindow={withinCustomerWindow}
        templates={templates}
        templateKey={templateKey}
        setTemplateKey={setTemplateKey}
        selectedTemplate={selectedTemplate}
        templatePositions={templatePositions}
        templateVarValues={templateVarValues}
        setTemplateVarValues={setTemplateVarValues}
        templateValuesJoined={templateValuesJoined}
        sending={sending}
      />
    </form>
  );
}