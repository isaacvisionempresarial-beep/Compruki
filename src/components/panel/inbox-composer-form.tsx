"use client";

import { InboxComposerDraft } from "@/components/panel/inbox-composer-draft";
import { InboxComposerQuickReplies } from "@/components/panel/inbox-composer-quick-replies";
import { InboxComposerSendSuccess } from "@/components/panel/inbox-composer-send-success";
import { InboxComposerTemplates } from "@/components/panel/inbox-composer-templates";
import type { InboxComposerProps } from "@/components/panel/inbox-composer-props";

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
}: Omit<InboxComposerProps, "customerWindow" | "businessPhoneLabel">) {
  return (
    <form action={sendAction} className="flex flex-col gap-1.5">
      <input type="hidden" name="conversationId" value={active.id} />
      {withinCustomerWindow ? (
        <InboxComposerQuickReplies
          active={active}
          drafting={drafting}
          draftAction={draftAction}
          maybeSignalTyping={maybeSignalTyping}
          shownOrders={shownOrders}
          setDraft={setDraft}
          quickCategory={quickCategory}
          setQuickCategory={setQuickCategory}
          quickReplyId={quickReplyId}
          setQuickReplyId={setQuickReplyId}
          quickReplies={quickReplies}
        />
      ) : null}
      <InboxComposerDraft
        activeId={active.id}
        composerKey={composerKey}
        composerRef={composerRef}
        draft={draft}
        setDraft={setDraft}
        withinCustomerWindow={withinCustomerWindow}
        maybeSignalTyping={maybeSignalTyping}
        sending={sending}
      />
      {sendState.error ? (
        <p className="text-[11px] leading-4 text-danger">{sendState.error}</p>
      ) : null}
      {sendState.ok ? (
        <InboxComposerSendSuccess
          okMessage={sendState.ok}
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
      ) : null}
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