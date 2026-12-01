"use client";

import { InboxComposerFormCompose } from "@/components/panel/inbox-composer-form-compose";
import type { InboxComposerFormProps } from "@/components/panel/inbox-composer-form-types";
import { InboxComposerFormSendFeedback } from "@/components/panel/inbox-composer-form-send-feedback";
import { InboxComposerTemplates } from "@/components/panel/inbox-composer-templates";

export function InboxComposerFormBody(props: InboxComposerFormProps) {
  return (
    <>
      <InboxComposerFormCompose
        active={props.active}
        withinCustomerWindow={props.withinCustomerWindow}
        draft={props.draft}
        setDraft={props.setDraft}
        composerKey={props.composerKey}
        composerRef={props.composerRef}
        maybeSignalTyping={props.maybeSignalTyping}
        drafting={props.drafting}
        draftAction={props.draftAction}
        quickCategory={props.quickCategory}
        setQuickCategory={props.setQuickCategory}
        quickReplyId={props.quickReplyId}
        setQuickReplyId={props.setQuickReplyId}
        quickReplies={props.quickReplies}
        shownOrders={props.shownOrders}
        sending={props.sending}
      />
      <InboxComposerFormSendFeedback
        sendError={props.sendState.error}
        sendOk={props.sendState.ok}
        active={props.active}
        activeFollowup={props.activeFollowup}
        following={props.following}
        createCrmHoy={props.createCrmHoy}
        createCrmTomorrow={props.createCrmTomorrow}
        resolvingFollow={props.resolvingFollow}
        resolveFollowAction={props.resolveFollowAction}
        advanceActiveCrmStage={props.advanceActiveCrmStage}
        snoozeActiveCrm={props.snoozeActiveCrm}
        markActiveCrmHigh={props.markActiveCrmHigh}
        movingCrmStage={props.movingCrmStage}
        savingCrmMeta={props.savingCrmMeta}
        navIsCrm={props.navIsCrm}
        filter={props.filter}
        nextReply={props.nextReply}
        openNextReply={props.openNextReply}
      />
      <InboxComposerTemplates
        withinCustomerWindow={props.withinCustomerWindow}
        templates={props.templates}
        templateKey={props.templateKey}
        setTemplateKey={props.setTemplateKey}
        selectedTemplate={props.selectedTemplate}
        templatePositions={props.templatePositions}
        templateVarValues={props.templateVarValues}
        setTemplateVarValues={props.setTemplateVarValues}
        templateValuesJoined={props.templateValuesJoined}
        sending={props.sending}
      />
    </>
  );
}
