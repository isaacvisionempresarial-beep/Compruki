"use client";

import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxBtnDark as btnDark, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { MutableRefObject } from "react";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveToolbar({
  active,
  activeFollowup,
  openFollowups,
  crmStageAction,
  movingCrmStage,
  crmTriageAdvanceIntentRef,
  crmNoteAction,
  savingCrmNote,
  resolveFollowAction,
  resolvingFollow,
  advanceActiveCrmStage,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  crmStageAction: ActionFn;
  movingCrmStage: boolean;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmNoteAction: ActionFn;
  savingCrmNote: boolean;
  resolveFollowAction: ActionFn;
  resolvingFollow: boolean;
  advanceActiveCrmStage: (stage?: FollowupStageId | null) => void;
}) {
  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      <span className="shrink-0 rounded-[4px] bg-card px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-muted uppercase">
        CRM
        {openFollowups.length > 1
          ? ` ${Math.max(1, openFollowups.findIndex((item) => item.id === activeFollowup.id) + 1)}/${openFollowups.length}`
          : ""}
      </span>
      <form
        action={crmStageAction}
        className="flex shrink-0 items-center gap-1"
        onSubmit={() => {
          crmTriageAdvanceIntentRef.current = false;
        }}
      >
        <input type="hidden" name="conversationId" value={active?.id || ""} />
        <input type="hidden" name="followupId" value={activeFollowup.id} />
        <select
          name="stage"
          defaultValue={activeFollowup.stage}
          key={`${activeFollowup.id}-stage-${activeFollowup.stage}`}
          aria-label="Etapa CRM"
          title="Etapa del seguimiento (sincroniza chat)"
          disabled={movingCrmStage}
          className={cx(ctrl, "w-[6.8rem]")}
          onChange={(event) => event.currentTarget.form?.requestSubmit()}
        >
          {FOLLOWUP_OPEN_STAGES.map((stage) => (
            <option key={stage.id} value={stage.id}>
              {stage.label}
            </option>
          ))}
        </select>
        {(() => {
          const nextStage = forwardFollowupStage(activeFollowup.stage);
          if (!nextStage) return null;
          return (
            <button
              type="button"
              className={btn}
              title={`Avanzar a ${followupStageLabel(nextStage)} (tecla S)`}
              disabled={movingCrmStage}
              onClick={() => advanceActiveCrmStage(nextStage)}
            >
              → {followupStageLabel(nextStage)}
            </button>
          );
        })()}
      </form>
      <form
        action={crmNoteAction}
        className="min-w-0 flex-1 basis-[8rem]"
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            event.currentTarget.requestSubmit();
          }
        }}
      >
        <input type="hidden" name="conversationId" value={active?.id || ""} />
        <input type="hidden" name="followupId" value={activeFollowup.id} />
        <input
          name="note"
          defaultValue={
            /^(seguimiento whatsapp|mensaje entrante por whatsapp|hola|hols)[\s!.?]*$/i.test(
              activeFollowup.note.trim(),
            )
              ? ""
              : activeFollowup.note
          }
          key={`${activeFollowup.id}-note-${activeFollowup.note}`}
          maxLength={400}
          placeholder="Nota…"
          aria-label="Nota del seguimiento"
          title="Nota del seguimiento. Enter o salir para guardar."
          disabled={savingCrmNote}
          className={cx(ctrl, "w-full max-w-[12rem]")}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            event.currentTarget.form?.requestSubmit();
          }}
        />
      </form>
      <form action={resolveFollowAction} className="ml-auto flex shrink-0 items-center gap-1">
        <input type="hidden" name="conversationId" value={active?.id || ""} />
        <input type="hidden" name="followupId" value={activeFollowup.id} />
        <button
          type="submit"
          name="status"
          value="done"
          disabled={resolvingFollow}
          className={btnDark}
          title="Marcar hecho (tecla H)"
        >
          {resolvingFollow ? "…" : "Hecho"}
        </button>
        <button
          type="submit"
          name="status"
          value="dismissed"
          disabled={resolvingFollow}
          className={btn}
          title="Descartar (tecla D)"
          aria-label="Descartar seguimiento"
        >
          ×
        </button>
      </form>
    </div>
  );
}