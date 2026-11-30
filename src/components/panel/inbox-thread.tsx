"use client";

import Link from "next/link";
import { InboxComposer } from "@/components/panel/inbox-composer";
import { InboxCrmStrip } from "@/components/panel/inbox-crm-strip";
import { startTransition, type Dispatch, type MutableRefObject, type RefObject, type SetStateAction } from "react";
import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { orderFocusHref } from "@/lib/store-order";
import {
  fillInboxQuickReply,
  inboxMediaLabel,
  orderStatusQuickReply,
  QUICK_REPLY_CATEGORIES,
  type InboxQuickReply,
  type QuickReplyCategory,
} from "@/lib/inbox-quick-replies";
import {
  inboxBtn as btn,
  inboxBtnDark as btnDark,
  inboxCtrl as ctrl,
  outboundAuthor,
  type InboxFilterId,
} from "@/lib/inbox-shared";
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
      <header className="shrink-0 space-y-1 border-b border-line px-2 py-1.5">
        <div className="flex min-w-0 flex-nowrap items-center gap-1 overflow-x-auto">
          <button
            type="button"
            className={cx(btn, "lg:hidden")}
            title="Volver a la lista"
            aria-label="Volver a la lista"
            onClick={() => setMobilePane("list")}
          >
            ←
          </button>
          <form
            action={renameAction}
            className="flex shrink-0 items-center"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                event.currentTarget.requestSubmit();
              }
            }}
          >
            <input type="hidden" name="conversationId" value={active.id} />
            <input
              name="contactName"
              defaultValue={active.contactName}
              key={`${active.id}-name-${active.contactName}`}
              placeholder="Nombre"
              aria-label="Nombre del contacto"
              maxLength={80}
              disabled={renaming}
              className={cx(ctrl, "w-[9rem] font-semibold")}
            />
          </form>
          <button
            type="button"
            onClick={() => void copyActivePhone()}
            title="Copiar celular"
            className="shrink-0 text-[11px] text-muted tabular-nums hover:text-ink hover:underline"
          >
            {active.phone}
          </button>
          {phoneCopied ? (
            <span className="shrink-0 text-[10px] font-semibold text-success">Copiado</span>
          ) : null}
          <form
            action={assignAction}
            className="flex shrink-0 items-center gap-1"
            onSubmit={(event) => {
              const next = String(new FormData(event.currentTarget).get("assignedTo") || "");
              if (!active.assignedTo || active.assignedTo === next) return;
              const owner = assigneeName(active.assignedTo);
              const openCount = activeFollowup?.openCount ?? 0;
              const ok = window.confirm(
                openCount > 1
                  ? `¿Cambiar responsable de ${owner}? Hay ${openCount} seguimientos abiertos: solo se mueven los libres o de ${owner}.`
                  : `¿Cambiar responsable de ${owner}? En CRM solo se mueven seguimientos libres o de ${owner}.`,
              );
              if (!ok) event.preventDefault();
            }}
          >
            <input type="hidden" name="conversationId" value={active.id} />
            <select
              name="assignedTo"
              defaultValue={active.assignedTo}
              key={`${active.id}-a-${active.assignedTo}`}
              aria-label="Responsable del chat"
              title="Responsable del chat (CRM: libres o del dueño anterior)"
              disabled={assigning}
              className={cx(ctrl, "max-w-[9.5rem]")}
              onChange={(event) => event.currentTarget.form?.requestSubmit()}
            >
              <option value="">Sin asignar</option>
              {assignees.map((person) => (
                <option key={person.userId} value={person.userId}>
                  {person.name || person.email}
                  {person.userId === actorUserId ? " (tú)" : ""}
                </option>
              ))}
            </select>
          </form>
          {active.assignedTo !== actorUserId ? (
            <form
              action={assignAction}
              className="shrink-0"
              onSubmit={(event) => {
                if (!active.assignedTo) return;
                const owner = assigneeName(active.assignedTo);
                const openCount = activeFollowup?.openCount ?? 0;
                const ok = window.confirm(
                  openCount > 1
                    ? `¿Tomar este chat de ${owner}? Hay ${openCount} seguimientos abiertos: solo se mueven los libres o de ${owner}.`
                    : `¿Tomar este chat de ${owner}? En CRM solo se mueven seguimientos libres o de ${owner}.`,
                );
                if (!ok) event.preventDefault();
              }}
            >
              <input type="hidden" name="conversationId" value={active.id} />
              <input type="hidden" name="assignedTo" value={actorUserId} />
              <button
                type="submit"
                disabled={assigning}
                className={btnDark}
                title="Asignarme este chat; CRM solo libres o del dueño anterior"
              >
                Mío
              </button>
            </form>
          ) : null}
          {active.botQueue ? (
            <form action={takeOverAction} className="shrink-0">
              <input type="hidden" name="conversationId" value={active.id} />
              <input type="hidden" name="filter" value={filter} />
              <button
                type="submit"
                disabled={takingOver}
                className={btnDark}
                title="Pausa el bot sin enviar mensaje y te asigna el chat"
              >
                {takingOver ? "…" : "Tomar bot"}
              </button>
            </form>
          ) : null}
          <form
            action={stageAction}
            className="flex shrink-0 items-center gap-1"
            onSubmit={(event) => {
              // Con seguimiento abierto la etapa va oculta (solo status): el server no toca CRM.
              if (activeFollowup) return;
              const nextStage = String(new FormData(event.currentTarget).get("stage") || "");
              if (!nextStage || nextStage === active.pipelineStage) return;
              const crmOpen = crmById[active.id]?.openCount ?? 0;
              if (crmOpen <= 1) return;
              const from = followupStageLabel(active.pipelineStage);
              const ok = window.confirm(
                `¿Cambiar etapa de ${from}? Hay ${crmOpen} seguimientos abiertos: solo se actualizan los que estaban en ${from}.`,
              );
              if (!ok) event.preventDefault();
            }}
          >
            <input type="hidden" name="conversationId" value={active.id} />
            {!activeFollowup ? (
              <select
                name="stage"
                defaultValue={active.pipelineStage}
                key={`${active.id}-s-${active.pipelineStage}`}
                aria-label="Etapa"
                title="Etapa del chat (CRM: solo la misma etapa anterior)"
                disabled={staging}
                className={cx(ctrl, "w-[6rem]")}
                onChange={(event) => event.currentTarget.form?.requestSubmit()}
              >
                {FOLLOWUP_OPEN_STAGES.map((stage) => (
                  <option key={stage.id} value={stage.id}>
                    {stage.label}
                  </option>
                ))}
              </select>
            ) : (
              <input type="hidden" name="stage" value={active.pipelineStage} />
            )}
            <select
              name="status"
              defaultValue={active.status}
              key={`${active.id}-st-${active.status}`}
              aria-label="Estado"
              title="Estado del chat"
              disabled={staging}
              className={cx(ctrl, "w-[5.2rem]")}
              onChange={(event) => event.currentTarget.form?.requestSubmit()}
            >
              <option value="open">Abierta</option>
              <option value="pending">Pendiente</option>
              <option value="closed">Cerrada</option>
            </select>
          </form>
          {(assigning || staging || renaming) && (
            <span className="shrink-0 text-[10px] text-muted">Guardando…</span>
          )}
          <div className="ml-auto flex shrink-0 items-center gap-2 pl-1">
            <Link
              href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
              className="text-[11px] font-semibold text-accent-strong hover:underline"
              title="Ver pedidos de este celular"
            >
              Pedidos
            </Link>
            <Link
              href={`/panel/clientes?q=${encodeURIComponent(active.phone)}#contactos`}
              className="text-[11px] font-semibold text-accent-strong hover:underline"
              title="Ver contacto en CRM"
            >
              CRM
            </Link>
          </div>
        </div>

        {!activeFollowup ? (
          <details className="rounded-[6px] border border-line/80 bg-subtle/40 px-1.5 py-1">
            <summary className="cursor-pointer text-[11px] font-semibold text-ink">
              + Seguimiento CRM
              <span className="ml-1 font-normal text-muted">(T = hoy · N = mañana)</span>
            </summary>
            <form action={followAction} className="mt-1 flex min-w-0 flex-wrap items-center gap-1">
              <input type="hidden" name="conversationId" value={active.id} />
              <input type="hidden" name="assignSelf" value="1" />
              <input
                name="note"
                placeholder="Nota…"
                aria-label="Nota para seguimiento"
                maxLength={400}
                className={cx(ctrl, "min-w-[8rem] flex-1")}
              />
              <select
                name="priority"
                defaultValue="normal"
                aria-label="Prioridad del seguimiento"
                title="Prioridad"
                disabled={following}
                className={cx(ctrl, "w-[5.2rem]")}
              >
                <option value="low">Baja</option>
                <option value="normal">Normal</option>
                <option value="high">Alta</option>
              </select>
              <input
                type="date"
                name="dueAt"
                aria-label="Vence"
                title="Fecha de vencimiento"
                disabled={following}
                className={cx(ctrl, "w-[8.2rem]")}
              />
              <button
                type="submit"
                disabled={following}
                className={btnDark}
                title="Crear seguimiento (te asigna a ti)"
              >
                {following ? "…" : "Crear"}
              </button>
            </form>
          </details>
        ) : null}
      </header>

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

      <div className="flex shrink-0 items-center gap-1 border-b border-line px-2 py-1">
        <input
          value={threadQuery}
          onChange={(event) => setThreadQuery(event.target.value)}
          placeholder="Buscar en este hilo…"
          aria-label="Buscar en este hilo"
          className={cx(ctrl, "min-w-0 flex-1")}
        />
        {threadQuery.trim() ? (
          <span className="shrink-0 text-[10px] tabular-nums text-muted">
            {threadMessages.length}/{messages.length}
          </span>
        ) : null}
      </div>

      <div
        ref={threadRef}
        className="min-h-0 flex-1 space-y-1.5 overflow-y-auto bg-canvas/40 px-2.5 py-2.5"
      >
        {failedCount > 0 ? (
          <button
            type="button"
            className="text-[11px] font-semibold text-muted hover:text-ink"
            onClick={() => setShowFailed((value) => !value)}
          >
            {showFailed
              ? "Ocultar mensajes fallidos"
              : `Mostrar ${failedCount} fallido(s)`}
          </button>
        ) : null}
        {threadMessages.length === 0 ? (
          <p className="text-xs text-muted">
            {threadQuery.trim()
              ? "Nada coincide en este hilo."
              : messages.length > 0
                ? "Solo hay fallidos ocultos. Muestra fallidos o envía una plantilla."
                : "Sin mensajes. Escribe abajo o manda una plantilla."}
          </p>
        ) : (
          threadMessages.map((msg) => {
            const failed = msg.direction === "outbound" && msg.deliveryStatus === "failed";
            const author =
              msg.direction === "outbound" ? outboundAuthor(msg.createdBy) : null;
            const mark = deliveryMark(
              msg.deliveryStatus,
              msg.direction === "outbound",
              msg.deliveryDetail,
            );
            const mediaLabel = inboxMediaLabel(msg.messageType);
            const copied = copiedMsgId === msg.id;
            const bubble = (
              <button
                type="button"
                className={cx(
                  "block w-full max-w-[min(88%,26rem)] rounded-[10px] px-2.5 py-1.5 text-left text-[13px] leading-snug",
                  msg.direction === "outbound"
                    ? failed
                      ? "bg-[#7f1d1d] text-on-dark"
                      : author?.kind === "bot"
                        ? "bg-ink text-canvas"
                        : "bg-primary text-on-dark"
                    : "bg-card text-ink shadow-[0_0_0_1px_var(--color-line)]",
                )}
                title={copied ? "Copiado" : "Clic para copiar"}
                onClick={() => void copyMessageBody(msg.id, msg.body)}
              >
                {author ? (
                  <p
                    className={cx(
                      "mb-0.5 text-[9px] font-bold tracking-wide uppercase",
                      failed ? "text-on-dark/70" : "text-canvas/70",
                    )}
                    title={
                      author.kind === "bot"
                        ? "Respuesta automática del bot"
                        : author.kind === "human"
                          ? `Enviado por ${msg.createdBy.trim()}`
                          : "Enviado desde el panel"
                    }
                  >
                    {author.kind === "bot"
                      ? "Bot"
                      : author.kind === "human"
                        ? `Humano · ${author.label}`
                        : "Equipo"}
                  </p>
                ) : null}
                {mediaLabel ? (
                  <p
                    className={cx(
                      "mb-0.5 text-[10px] font-bold tracking-wide uppercase",
                      msg.direction === "outbound"
                        ? author?.kind === "bot"
                          ? "text-canvas/65"
                          : "text-on-dark/70"
                        : "text-muted",
                    )}
                  >
                    {mediaLabel}
                  </p>
                ) : null}
                {msg.mediaId &&
                (msg.messageType === "image" || msg.messageType === "sticker") ? (
                  brokenMediaIds[msg.id] ? (
                    <p
                      className={cx(
                        "mb-1 text-[11px]",
                        msg.direction === "outbound" ? "text-on-dark/70" : "text-muted",
                      )}
                    >
                      Media no disponible (Meta lo borra ~7 días si no se abrió antes).
                    </p>
                  ) : (
                    // Proxy autenticado (cache local + Meta); next/image no aplica aquí.
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/panel/inbox/media/${msg.id}`}
                      alt={msg.body || mediaLabel || "Media"}
                      className="mb-1 max-h-56 w-full cursor-zoom-in rounded-[8px] object-contain bg-black/10"
                      loading="lazy"
                      title="Abrir tamaño completo"
                      onClick={(event) => {
                        event.stopPropagation();
                        window.open(`/panel/inbox/media/${msg.id}`, "_blank", "noopener,noreferrer");
                      }}
                      onError={() =>
                        setBrokenMediaIds((prev) => ({ ...prev, [msg.id]: true }))
                      }
                    />
                  )
                ) : null}
                {msg.mediaId && msg.messageType === "audio" ? (
                  <audio
                    controls
                    preload="none"
                    className="mb-1 w-full"
                    src={`/panel/inbox/media/${msg.id}`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    Audio
                  </audio>
                ) : null}
                {msg.mediaId && msg.messageType === "video" ? (
                  <video
                    controls
                    preload="none"
                    className="mb-1 max-h-56 w-full rounded-[8px] bg-black/10"
                    src={`/panel/inbox/media/${msg.id}`}
                    onClick={(event) => event.stopPropagation()}
                  >
                    Video
                  </video>
                ) : null}
                {msg.mediaId && msg.messageType === "document" ? (
                  <a
                    href={`/panel/inbox/media/${msg.id}`}
                    target="_blank"
                    rel="noreferrer"
                    className={cx(
                      "mb-1 inline-flex text-[11px] font-semibold underline",
                      msg.direction === "outbound" ? "text-on-dark/90" : "text-accent-strong",
                    )}
                    onClick={(event) => event.stopPropagation()}
                  >
                    Abrir archivo
                  </a>
                ) : null}
                <p className="whitespace-pre-wrap">{msg.body}</p>
                {failed && msg.deliveryDetail ? (
                  <p className="mt-1 text-[11px] leading-4 text-[#fecaca]">{msg.deliveryDetail}</p>
                ) : null}
                <p
                  className={cx(
                    "mt-0.5 flex items-center gap-1 text-[9px]",
                    msg.direction === "outbound"
                      ? author?.kind === "bot"
                        ? "justify-end text-canvas/60"
                        : "justify-end text-on-dark/65"
                      : "text-muted",
                  )}
                >
                  <span>
                    {copied
                      ? "Copiado"
                      : new Date(msg.createdAt).toLocaleString("es-CO", {
                          day: "2-digit",
                          month: "2-digit",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                  </span>
                  {!copied && mark ? (
                    <span
                      className={cx("font-semibold tracking-tight", mark.className)}
                      title={mark.title}
                    >
                      {mark.text}
                    </span>
                  ) : null}
                </p>
              </button>
            );
            if (!failed) {
              return (
                <div
                  key={msg.id}
                  className={cx(
                    "max-w-[min(88%,26rem)]",
                    msg.direction === "outbound" ? "ml-auto" : "mr-auto",
                  )}
                >
                  {bubble}
                </div>
              );
            }
            return (
              <div key={msg.id} className="ml-auto flex max-w-[min(88%,26rem)] flex-col items-end gap-1">
                {bubble}
                {withinCustomerWindow && msg.body.trim() ? (
                  <button
                    type="button"
                    className={btn}
                    title="Poner el texto fallido en el composer para reenviar"
                    onClick={() => {
                      setDraft(msg.body);
                      window.requestAnimationFrame(() => {
                        composerRef.current?.focus({ preventScroll: true });
                      });
                    }}
                  >
                    Reenviar
                  </button>
                ) : (
                  <p className="text-[10px] text-muted">
                    Ventana cerrada: usa plantilla Meta para reintentar.
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>

      {active ? (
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
      ) : null}
    </>
  )}
</section>
  );
}
