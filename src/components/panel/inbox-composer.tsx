"use client";

import { type Dispatch, type RefObject, type SetStateAction } from "react";
import { InboxComposerQuickReplies } from "@/components/panel/inbox-composer-quick-replies";
import { InboxComposerSendSuccess } from "@/components/panel/inbox-composer-send-success";
import { InboxComposerTemplates } from "@/components/panel/inbox-composer-templates";
import { InboxComposerWindowBanner } from "@/components/panel/inbox-composer-window-banner";
import { type FollowupStageId } from "@/lib/crm-pipeline";
import {
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import { cx } from "@/lib/cx";
import {
  inboxBtnDark as btnDark,
  type InboxFilterId,
} from "@/lib/inbox-shared";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxActionState, InboxTemplateOption } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export function InboxComposer({
  active,
  withinCustomerWindow,
  customerWindow,
  businessPhoneLabel,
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
}: {
  active: InboxConversation;
  withinCustomerWindow: boolean;
  customerWindow: { open: boolean; leftLabel: string; urgent: boolean };
  businessPhoneLabel: string;
  sendAction: ActionFn;
  sending: boolean;
  sendState: Pick<InboxActionState, "ok" | "error">;
  draft: string;
  setDraft: Dispatch<SetStateAction<string>>;
  composerKey: number;
  composerRef: RefObject<HTMLTextAreaElement | null>;
  maybeSignalTyping: () => void;
  draftAction: ActionFn;
  drafting: boolean;
  quickCategory: QuickReplyCategory | "";
  setQuickCategory: Dispatch<SetStateAction<QuickReplyCategory | "">>;
  quickReplyId: string;
  setQuickReplyId: Dispatch<SetStateAction<string>>;
  quickReplies: InboxQuickReply[];
  shownOrders: PhoneOrderChip[];
  templates: InboxTemplateOption[];
  templateKey: string;
  setTemplateKey: Dispatch<SetStateAction<string>>;
  selectedTemplate: InboxTemplateOption | null;
  templatePositions: number[];
  templateVarValues: Record<string, string>;
  setTemplateVarValues: Dispatch<SetStateAction<Record<string, string>>>;
  templateValuesJoined: string;
  activeFollowup: PhoneFollowupChip | null;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
  resolvingFollow: boolean;
  resolveFollowAction: ActionFn;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
  snoozeActiveCrm: (due: "today" | "tomorrow" | "plus2" | "plus7" | "clear") => void;
  markActiveCrmHigh: () => void;
  movingCrmStage: boolean;
  savingCrmMeta: boolean;
  navIsCrm: boolean;
  filter: InboxFilterId;
  nextReply: InboxConversation | null;
  openNextReply: () => void;
}) {
  return (
    <footer className="shrink-0 border-t border-line bg-card px-2.5 py-2">
      <InboxComposerWindowBanner
        withinCustomerWindow={withinCustomerWindow}
        customerWindow={customerWindow}
        businessPhoneLabel={businessPhoneLabel}
      />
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
        <div className="flex items-stretch gap-1.5">
          <textarea
            key={`body-${active.id}-${composerKey}`}
            ref={composerRef}
            name="body"
            rows={4}
            value={draft}
            onChange={(event) => {
              setDraft(event.target.value);
              maybeSignalTyping();
            }}
            onFocus={() => maybeSignalTyping()}
            placeholder={
              withinCustomerWindow
                ? "Escribe el mensaje… (Enter envía, Shift+Enter salto de línea)"
                : "Texto libre bloqueado — usa plantilla Meta"
            }
            disabled={!withinCustomerWindow}
            onKeyDown={(event) => {
              if (!withinCustomerWindow) return;
              if (event.key !== "Enter" || event.shiftKey) return;
              event.preventDefault();
              event.currentTarget.form?.requestSubmit();
            }}
            className="min-h-[5.5rem] max-h-48 flex-1 resize-y rounded-[8px] border border-line bg-canvas px-2.5 py-2 text-sm leading-snug outline-none focus:border-ink disabled:opacity-60"
          />
          <button
            type="submit"
            name="mode"
            value="text"
            disabled={sending || !withinCustomerWindow || !draft.trim()}
            className={cx(btnDark, "self-end")}
          >
            {sending ? "…" : "Enviar"}
          </button>
        </div>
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
    </footer>
  );
}