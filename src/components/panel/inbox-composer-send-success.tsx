"use client";

import { startTransition } from "react";
import {
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import { inboxBtn as btn, inboxBtnDark as btnDark, type InboxFilterId } from "@/lib/inbox-shared";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import type { InboxConversation } from "@/server/whatsapp-inbox";

type ActionFn = (payload: FormData) => void;

export function InboxComposerSendSuccess({
  okMessage,
  active,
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
  okMessage: string;
  active: InboxConversation;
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
    <div className="flex flex-wrap items-center gap-1.5">
      <p className="text-[11px] leading-4 text-success">{okMessage}</p>
      {!activeFollowup ? (
        <>
          <button
            type="button"
            className={btn}
            title="Crear seguimiento CRM para hoy y asignártelo (tecla T)"
            disabled={following}
            onClick={createCrmHoy}
          >
            {following ? "…" : "CRM hoy"}
          </button>
          <button
            type="button"
            className={btn}
            title="Crear seguimiento CRM para mañana y asignártelo (tecla N)"
            disabled={following}
            onClick={createCrmTomorrow}
          >
            {following ? "…" : "CRM mañana"}
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className={btnDark}
            title="Marcar seguimiento hecho (tecla H)"
            disabled={resolvingFollow}
            onClick={() => {
              if (!active?.id || !activeFollowup || resolvingFollow) return;
              const fd = new FormData();
              fd.set("conversationId", active.id);
              fd.set("followupId", activeFollowup.id);
              fd.set("status", "done");
              startTransition(() => {
                resolveFollowAction(fd);
              });
            }}
          >
            {resolvingFollow ? "…" : "Hecho"}
          </button>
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
                {movingCrmStage ? "…" : `→ ${followupStageLabel(nextStage)}`}
              </button>
            );
          })()}
          <button
            type="button"
            className={btn}
            title="Posponer a mañana (tecla M)"
            disabled={savingCrmMeta}
            onClick={() => snoozeActiveCrm("tomorrow")}
          >
            {savingCrmMeta ? "…" : "Mañana"}
          </button>
          <button
            type="button"
            className={btn}
            title="Posponer 2 días"
            disabled={savingCrmMeta}
            onClick={() => snoozeActiveCrm("plus2")}
          >
            {savingCrmMeta ? "…" : "+2d"}
          </button>
          <button
            type="button"
            className={btn}
            title="Posponer 7 días"
            disabled={savingCrmMeta}
            onClick={() => snoozeActiveCrm("plus7")}
          >
            {savingCrmMeta ? "…" : "+7d"}
          </button>
          <button
            type="button"
            className={btn}
            title="Marcar prioridad alta (tecla P)"
            disabled={savingCrmMeta || activeFollowup.high}
            onClick={markActiveCrmHigh}
          >
            {savingCrmMeta ? "…" : "Alta"}
          </button>
          {activeFollowup.dueAt ? (
            <button
              type="button"
              className={btn}
              title="Quitar fecha de vencimiento (tecla C)"
              disabled={savingCrmMeta}
              onClick={() => snoozeActiveCrm("clear")}
            >
              {savingCrmMeta ? "…" : "Sin fecha"}
            </button>
          ) : null}
        </>
      )}
      {nextReply && nextReply.id !== active.id ? (
        <button
          type="button"
          className={btnDark}
          title={
            filter === "overdue"
              ? "Siguiente CRM vencido (tecla ])"
              : filter === "crmtoday"
                ? "Siguiente CRM de hoy (tecla ])"
                : filter === "crmhigh"
                  ? "Siguiente CRM alta (tecla ])"
                  : filter === "crmmine"
                    ? "Siguiente CRM mío (tecla ])"
                    : navIsCrm
                      ? "Siguiente seguimiento CRM (tecla ])"
                      : "Abrir el siguiente de la cola (tecla ])"
          }
          onClick={openNextReply}
        >
          {filter === "overdue"
            ? "Sig. Venc."
            : filter === "crmtoday"
              ? "Sig. Hoy"
              : filter === "crmhigh"
                ? "Sig. Alta"
                : filter === "crmmine"
                  ? "Sig. Míos"
                  : navIsCrm
                    ? "Sig. CRM"
                    : "Sig. en cola"}
        </button>
      ) : null}
    </div>
  );
}