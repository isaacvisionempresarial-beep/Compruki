"use client";

import Link from "next/link";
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

      <div className="shrink-0 border-b border-line px-2 py-1.5 text-[11px] leading-4">
        {!contextReady ? (
          <p className="text-muted">…</p>
        ) : activeFollowup ? (
          <div className="space-y-1.5 rounded-[8px] border border-line bg-subtle/40 px-2 py-1.5">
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
              <form
                action={resolveFollowAction}
                className="ml-auto flex shrink-0 items-center gap-1"
              >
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
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 text-muted">
              <form
                action={crmMetaAction}
                className="flex min-w-0 flex-wrap items-center gap-1"
                onSubmit={() => {
                  crmTriageAdvanceIntentRef.current = false;
                }}
              >
                <input type="hidden" name="conversationId" value={active?.id || ""} />
                <input type="hidden" name="followupId" value={activeFollowup.id} />
                <select
                  name="assignedTo"
                  defaultValue={activeFollowup.assignedTo}
                  key={`${activeFollowup.id}-asg-${activeFollowup.assignedTo || "none"}`}
                  aria-label="Responsable CRM"
                  title="Responsable del seguimiento"
                  disabled={savingCrmMeta}
                  className={cx(ctrl, "max-w-[7.5rem]")}
                  onChange={(event) => event.currentTarget.form?.requestSubmit()}
                >
                  <option value="">Libre</option>
                  {assignees.map((person) => (
                    <option key={person.userId} value={person.userId}>
                      {person.name || person.email}
                    </option>
                  ))}
                </select>
                <select
                  name="priority"
                  defaultValue={activeFollowup.priority}
                  key={`${activeFollowup.id}-pri-${activeFollowup.priority}`}
                  aria-label="Prioridad CRM"
                  title="Prioridad (P = alta)"
                  disabled={savingCrmMeta}
                  className={cx(ctrl, "w-[4.8rem]")}
                  onChange={(event) => event.currentTarget.form?.requestSubmit()}
                >
                  <option value="low">Baja</option>
                  <option value="normal">Normal</option>
                  <option value="high">Alta</option>
                </select>
                <select
                  name="duePreset"
                  defaultValue=""
                  key={`${activeFollowup.id}-preset-${activeFollowup.dueAt || "none"}`}
                  aria-label="Vencimiento"
                  title={
                    activeFollowup.overdue
                      ? `Vencido (${activeFollowup.dueLabel}) · T hoy · M mañana · C sin fecha`
                      : activeFollowup.dueLabel
                        ? `Vence ${activeFollowup.dueLabel} · T hoy · M mañana · C sin fecha`
                        : "Sin fecha · T hoy · M mañana · C limpiar"
                  }
                  disabled={savingCrmMeta}
                  className={cx(
                    ctrl,
                    "w-[6.5rem]",
                    activeFollowup.overdue ? "border-danger text-danger" : "",
                  )}
                  onChange={(event) => {
                    if (!event.currentTarget.value) return;
                    event.currentTarget.form?.requestSubmit();
                  }}
                >
                  <option value="">
                    {activeFollowup.dueLabel
                      ? activeFollowup.overdue
                        ? `Venc. ${activeFollowup.dueLabel}`
                        : activeFollowup.dueLabel
                      : "Vence…"}
                  </option>
                  <option value="today">Hoy</option>
                  <option value="tomorrow">Mañana</option>
                  <option value="plus2">+2 días</option>
                  <option value="plus7">+7 días</option>
                  <option value="clear">Sin fecha</option>
                </select>
                <input
                  type="date"
                  name="dueAt"
                  defaultValue={activeFollowup.dueAt || ""}
                  key={`${activeFollowup.id}-due-${activeFollowup.dueAt || "none"}`}
                  aria-label="Fecha exacta"
                  title="Fecha exacta de vencimiento"
                  disabled={savingCrmMeta}
                  className={cx(
                    ctrl,
                    "w-[7.5rem]",
                    activeFollowup.overdue ? "border-danger text-danger" : "",
                  )}
                  onChange={(event) => event.currentTarget.form?.requestSubmit()}
                />
              </form>
              {openFollowups.length > 1 ? (
                <button
                  type="button"
                  className={btn}
                  title="Siguiente seguimiento de este celular"
                  onClick={cycleCrmFollowup}
                >
                  Siguiente
                </button>
              ) : null}
              {shownOrders.length > 0 ? (
                <span className="ml-auto flex min-w-0 flex-wrap items-center gap-x-2 gap-y-0.5">
                  {shownOrders.map((order) => (
                    <Link
                      key={order.number}
                      href={orderFocusHref(order.number)}
                      className="inline-flex min-w-0 items-baseline gap-1 truncate text-ink hover:underline"
                      title={`${order.number} · ${order.statusLabel} · ${order.totalLabel}`}
                    >
                      <span className="font-semibold">{order.number}</span>
                      <span className="truncate text-muted">{order.statusLabel}</span>
                      <span className="shrink-0 tabular-nums text-muted">
                        {order.totalLabel}
                      </span>
                    </Link>
                  ))}
                  {extraOrders > 0 ? (
                    <Link
                      href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
                      className="shrink-0 font-semibold text-muted hover:text-ink hover:underline"
                      title="Ver más pedidos"
                    >
                      +{extraOrders}
                    </Link>
                  ) : null}
                </span>
              ) : null}
            </div>
          </div>
        ) : (
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
            {shownOrders.length === 0 ? (
              <span className="text-muted">Sin pedidos</span>
            ) : (
              shownOrders.map((order) => (
                <Link
                  key={order.number}
                  href={orderFocusHref(order.number)}
                  className="inline-flex min-w-0 items-baseline gap-1 truncate text-ink hover:underline"
                  title={`${order.number} · ${order.statusLabel} · ${order.totalLabel}`}
                >
                  <span className="font-semibold">{order.number}</span>
                  <span className="truncate text-muted">{order.statusLabel}</span>
                  <span className="shrink-0 tabular-nums text-muted">{order.totalLabel}</span>
                </Link>
              ))
            )}
            {extraOrders > 0 ? (
              <Link
                href={`/panel/pedidos?q=${encodeURIComponent(phoneKey)}`}
                className="shrink-0 font-semibold text-muted hover:text-ink hover:underline"
              >
                +{extraOrders}
              </Link>
            ) : null}
            <span className="text-muted">·</span>
            <span className="text-muted">Sin CRM</span>
            <button
              type="button"
              className="font-semibold text-ink underline-offset-2 hover:underline"
              title="Crear seguimiento para hoy (tecla T)"
              disabled={following}
              onClick={createCrmHoy}
            >
              {following ? "…" : "Hoy"}
            </button>
            <button
              type="button"
              className="font-semibold text-ink underline-offset-2 hover:underline"
              title="Crear seguimiento para mañana (tecla N)"
              disabled={following}
              onClick={createCrmTomorrow}
            >
              {following ? "…" : "Mañana"}
            </button>
          </div>
        )}
      </div>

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

      <footer className="shrink-0 border-t border-line bg-card px-2.5 py-2">
        {!withinCustomerWindow ? (
          <p className="mb-1.5 rounded-[8px] bg-warning-tint px-2 py-1.5 text-[11px] leading-4 text-warning">
            Fuera de ventana 24 h (o aún no te escribió). El texto libre no llega: abre{" "}
            <span className="font-semibold">Plantilla Meta</span> abajo
            {businessPhoneLabel
              ? ` o pídele un hola al ${businessPhoneLabel}.`
              : " o pídele un hola a tu WhatsApp Business."}
          </p>
        ) : (
          <p
            className={cx(
              "mb-1.5 rounded-[8px] px-2 py-1.5 text-[11px] leading-4",
              customerWindow.urgent
                ? "bg-warning-tint text-warning"
                : "bg-success-tint text-success",
            )}
          >
            Ventana abierta · quedan{" "}
            <span className="font-semibold tabular-nums">{customerWindow.leftLabel}</span>
            {customerWindow.urgent
              ? " — responde pronto o usa plantilla."
              : ": texto libre o respuestas rápidas."}
          </p>
        )}
        <form action={sendAction} className="flex flex-col gap-1.5">
          <input type="hidden" name="conversationId" value={active.id} />
          {withinCustomerWindow ? (
            <div className="flex min-w-0 flex-wrap items-center gap-1">
              <button
                type="button"
                disabled={drafting}
                className={btn}
                title="AG-07: arma un borrador (IA o plantilla). No envía solo."
                onClick={() => {
                  maybeSignalTyping();
                  const fd = new FormData();
                  fd.set("conversationId", active.id);
                  startTransition(() => {
                    draftAction(fd);
                  });
                }}
              >
                {drafting ? "…" : "Borrador AG-07"}
              </button>
              {shownOrders[0] ? (
                <button
                  type="button"
                  className={btn}
                  title={orderStatusQuickReply(shownOrders[0], active.contactName || "")}
                  onClick={() => {
                    setDraft(orderStatusQuickReply(shownOrders[0]!, active.contactName || ""));
                    maybeSignalTyping();
                  }}
                >
                  Estado pedido
                </button>
              ) : null}
              <select
                value={quickCategory}
                aria-label="Categoría de respuesta rápida"
                title="Filtrar respuestas por categoría"
                className={cx(ctrl, "w-[7.5rem]")}
                onChange={(event) => {
                  setQuickCategory(event.target.value as QuickReplyCategory | "");
                  setQuickReplyId("");
                }}
              >
                <option value="">Categoría…</option>
                {QUICK_REPLY_CATEGORIES.filter((cat) =>
                  quickReplies.some((item) => item.category === cat.id),
                ).map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
              <select
                value={quickReplyId}
                aria-label="Respuesta rápida"
                title="Elige una respuesta para pegarla en el mensaje"
                disabled={!quickCategory}
                className={cx(ctrl, "min-w-0 flex-1 basis-[10rem]")}
                onChange={(event) => {
                  const id = event.target.value;
                  setQuickReplyId(id);
                  const item = quickReplies.find((row) => row.id === id);
                  if (!item) return;
                  setDraft(fillInboxQuickReply(item.text, active.contactName || ""));
                  maybeSignalTyping();
                }}
              >
                <option value="">
                  {quickCategory ? "Respuesta…" : "Elige categoría"}
                </option>
                {quickReplies
                  .filter((item) => !quickCategory || item.category === quickCategory)
                  .map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
              </select>
            </div>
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
            <div className="flex flex-wrap items-center gap-1.5">
              <p className="text-[11px] leading-4 text-success">{sendState.ok}</p>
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
              {nextReply && nextReply.id !== activeId ? (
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
          ) : null}
          <details className="text-xs text-muted" open={!withinCustomerWindow}>
            <summary className="cursor-pointer font-semibold hover:text-ink">
              Plantilla Meta{templates.length ? ` (${templates.length})` : ""}
              {!withinCustomerWindow ? " · requerida" : ""}
            </summary>
            <div className="mt-1.5 flex flex-col gap-1.5">
              <div className="flex flex-wrap gap-1">
                {templates.length > 0 ? (
                  <>
                    <select
                      aria-label="Plantilla aprobada"
                      value={templateKey}
                      onChange={(event) => setTemplateKey(event.target.value)}
                      className={cx(ctrl, "min-w-[12rem] flex-1")}
                    >
                      {templates.map((item) => (
                        <option
                          key={`${item.name}-${item.language}`}
                          value={`${item.name}::${item.language}`}
                        >
                          {item.name} · {item.language}
                          {item.category ? ` · ${item.category}` : ""}
                        </option>
                      ))}
                    </select>
                    <input type="hidden" name="templateName" value={selectedTemplate?.name || ""} />
                    <input
                      type="hidden"
                      name="language"
                      value={selectedTemplate?.language || "es"}
                    />
                  </>
                ) : (
                  <>
                    <input name="templateName" placeholder="Nombre" className={cx(ctrl, "w-[8rem]")} />
                    <input name="language" defaultValue="es" className={cx(ctrl, "w-[4.5rem]")} />
                  </>
                )}
                <input type="hidden" name="templateValues" value={templateValuesJoined} />
                <button type="submit" name="mode" value="template" disabled={sending} className={btn}>
                  Enviar plantilla
                </button>
              </div>
              {selectedTemplate?.body ? (
                <p className="text-[11px] leading-4 text-muted">{selectedTemplate.body}</p>
              ) : null}
              {templatePositions.length > 0 ? (
                <div className="flex flex-wrap gap-1">
                  {templatePositions.map((position) => (
                    <label key={position} className="grid gap-0.5">
                      <span className="text-[10px] font-bold tracking-wide text-muted uppercase">
                        {`{{${position}}}`}
                      </span>
                      <input
                        value={templateVarValues[String(position)] || ""}
                        onChange={(event) =>
                          setTemplateVarValues((prev) => ({
                            ...prev,
                            [String(position)]: event.target.value,
                          }))
                        }
                        placeholder={position === 1 ? "Nombre" : `Valor ${position}`}
                        className={cx(ctrl, "w-[8.5rem]")}
                        required
                      />
                    </label>
                  ))}
                </div>
              ) : null}
            </div>
            <p className="mt-1 text-[11px] text-muted">
              {templates.length === 0
                ? "Sin plantillas aprobadas. Créalas en Conexión → Plantillas."
                : "Las plantillas en español aparecen primero. Si Meta aún revisa saludo_compruki, usa hello_world."}
            </p>
          </details>
        </form>
      </footer>
    </>
  )}
</section>
  );
}
