"use client";

import Link from "next/link";
import type { Dispatch, SetStateAction } from "react";
import { cx } from "@/lib/cx";
import { setInboxArrivalChimeMuted } from "@/lib/inbox-arrival-chime";
import {
  inboxBtn as btn,
  inboxBtnDark as btnDark,
  type InboxFilterId,
} from "@/lib/inbox-shared";
import { subscribePanelPush } from "@/lib/panel-push";
import type { InboxConversation } from "@/server/whatsapp-inbox";

export function InboxScreenToolbar({
  roleLabel,
  navIsCrm,
  crmQueue,
  replyQueueForUi,
  filter,
  replyFilter,
  prevReply,
  openPrevReply,
  openNextReply,
  openNextCrm,
  chimeMuted,
  setChimeMuted,
  notifyOffer,
  setNotifyOffer,
}: {
  roleLabel: string;
  navIsCrm: boolean;
  crmQueue: InboxConversation[];
  replyQueueForUi: InboxConversation[];
  filter: InboxFilterId;
  replyFilter: InboxFilterId;
  prevReply: InboxConversation | null;
  openPrevReply: () => void;
  openNextReply: () => void;
  openNextCrm: () => void;
  chimeMuted: boolean;
  setChimeMuted: Dispatch<SetStateAction<boolean>>;
  notifyOffer: boolean;
  setNotifyOffer: Dispatch<SetStateAction<boolean>>;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div className="min-w-0">
        <h1 className="text-xl leading-6 font-extrabold tracking-tight">Inbox WhatsApp</h1>
        <p className="text-xs text-muted">Meta · CRM · {roleLabel}</p>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <div className="flex items-center gap-1">
          {!navIsCrm && crmQueue.length > 0 ? (
            <button
              type="button"
              className={btn}
              title="Cola de seguimientos CRM abiertos (vence → alta); te asigna si está libre"
              onClick={openNextCrm}
            >
              Sig. CRM
              {crmQueue.length > 1 ? ` (${crmQueue.length})` : ""}
            </button>
          ) : null}
          {replyQueueForUi.length > 0 ? (
            <div className="flex items-center gap-1">
              <button
                type="button"
                className={btn}
                title={
                  filter === "overdue"
                    ? "Anterior CRM vencido (tecla [); te asigna si está libre"
                    : filter === "crmtoday"
                      ? "Anterior CRM de hoy (tecla [); te asigna si está libre"
                      : filter === "crmhigh"
                        ? "Anterior CRM alta (tecla [); te asigna si está libre"
                        : filter === "crmmine"
                          ? "Anterior CRM mío (tecla [); te asigna si está libre"
                          : navIsCrm
                            ? "Anterior seguimiento CRM (tecla [); te asigna si está libre"
                            : replyFilter === "urgent"
                              ? "Anterior ventana <2 h (tecla [); te asigna si está libre"
                              : replyFilter === "template"
                                ? "Anterior que necesita plantilla (tecla [); te asigna si está libre"
                                : "Anterior por responder (tecla [); te asigna si está libre"
                }
                disabled={!prevReply || replyQueueForUi.length < 2}
                onClick={openPrevReply}
              >
                Ant.
              </button>
              <button
                type="button"
                className={btnDark}
                title={
                  filter === "overdue"
                    ? "Siguiente CRM vencido (tecla ]); te asigna si está libre"
                    : filter === "crmtoday"
                      ? "Siguiente CRM de hoy (tecla ]); te asigna si está libre"
                      : filter === "crmhigh"
                        ? "Siguiente CRM alta (tecla ]); te asigna si está libre"
                        : filter === "crmmine"
                          ? "Siguiente CRM mío (tecla ]); te asigna si está libre"
                          : navIsCrm
                            ? "Siguiente seguimiento CRM (tecla ]); te asigna si está libre"
                            : replyFilter === "urgent"
                              ? "Siguiente ventana <2 h (tecla ]); te asigna si está libre"
                              : replyFilter === "template"
                                ? "Siguiente que necesita plantilla (tecla ]); te asigna si está libre"
                                : "Siguiente por responder (tecla ]); te asigna si está libre"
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
                          : replyFilter === "urgent"
                            ? "Sig. <2h"
                            : replyFilter === "template"
                              ? "Sig. Plant."
                              : "Sig. Resp."}
                {replyQueueForUi.length > 1 ? ` (${replyQueueForUi.length})` : ""}
              </button>
            </div>
          ) : null}
        </div>
        <div className="flex items-center gap-1 border-l border-line pl-1.5">
          <button
            type="button"
            className={btn}
            title={
              chimeMuted
                ? "Activar pitido al llegar un mensaje"
                : "Silenciar pitido al llegar un mensaje"
            }
            aria-pressed={chimeMuted}
            onClick={() => {
              const next = !chimeMuted;
              setChimeMuted(next);
              setInboxArrivalChimeMuted(next);
            }}
          >
            {chimeMuted ? "Mute" : "Sonido"}
          </button>
          {notifyOffer ? (
            <button
              type="button"
              className={btn}
              title="Activar avisos push (WhatsApp, pedidos, incidencias) aunque el panel esté cerrado"
              onClick={() => {
                void subscribePanelPush().then((result) => {
                  setNotifyOffer(
                    typeof Notification !== "undefined" && Notification.permission === "default",
                  );
                  if (!result.ok && typeof Notification !== "undefined") {
                    setNotifyOffer(Notification.permission === "default");
                  }
                });
              }}
            >
              Avisos
            </button>
          ) : null}
          <Link href="/panel/whatsapp" className={btn} title="Conexión Meta WhatsApp">
            Meta
          </Link>
        </div>
      </div>
    </div>
  );
}

export function InboxScreenNotices({
  feedbackError,
  feedbackOk,
  feedbackOkIsWarn,
  sendHasError,
  sendHasOk,
  queueNotice,
  setQueueNotice,
  arrivalNotice,
  setArrivalNotice,
  setFilter,
  openConversation,
}: {
  feedbackError: string | null;
  feedbackOk: string | null;
  feedbackOkIsWarn: boolean;
  sendHasError: boolean;
  sendHasOk: boolean;
  queueNotice: string | null;
  setQueueNotice: Dispatch<SetStateAction<string | null>>;
  arrivalNotice: { id: string; name: string; preview: string } | null;
  setArrivalNotice: Dispatch<
    SetStateAction<{ id: string; name: string; preview: string } | null>
  >;
  setFilter: Dispatch<SetStateAction<InboxFilterId>>;
  openConversation: (conversationId: string, opts?: { claimIfFree?: boolean }) => void;
}) {
  return (
    <>
      {feedbackError && !sendHasError ? <p className="text-xs text-danger">{feedbackError}</p> : null}
      {feedbackOk && !sendHasOk ? (
        <p className={cx("text-xs", feedbackOkIsWarn ? "text-warning" : "text-success")}>{feedbackOk}</p>
      ) : null}
      {queueNotice ? (
        <p role="status" className="text-xs font-medium text-muted">
          {queueNotice}
          <button
            type="button"
            className="ml-2 font-semibold text-ink underline-offset-2 hover:underline"
            onClick={() => setQueueNotice(null)}
          >
            Cerrar
          </button>
        </p>
      ) : null}

      {arrivalNotice ? (
        <div
          role="status"
          className="elevate-1 flex items-center gap-2 rounded-[10px] border border-line bg-card px-2.5 py-2"
        >
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-semibold text-ink">Nuevo · {arrivalNotice.name}</p>
            <p className="truncate text-[11px] text-muted">{arrivalNotice.preview}</p>
          </div>
          <button
            type="button"
            className={btnDark}
            title="Abrir y asignarme si está libre"
            onClick={() => {
              const id = arrivalNotice.id;
              setArrivalNotice(null);
              setFilter("awaiting");
              openConversation(id, { claimIfFree: true });
            }}
          >
            Abrir
          </button>
          <button
            type="button"
            className={btn}
            aria-label="Cerrar aviso (Esc)"
            title="Cerrar (Esc)"
            onClick={() => setArrivalNotice(null)}
          >
            ×
          </button>
        </div>
      ) : null}
    </>
  );
}
