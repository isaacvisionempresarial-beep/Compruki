"use client";

import Link from "next/link";
import { startTransition, type MutableRefObject } from "react";
import {
  FOLLOWUP_OPEN_STAGES,
  followupStageLabel,
  forwardFollowupStage,
  type FollowupStageId,
} from "@/lib/crm-pipeline";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { orderFocusHref } from "@/lib/store-order";
import { inboxBtn as btn, inboxBtnDark as btnDark, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStrip({
  active,
  contextReady,
  activeFollowup,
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
  assignees,
  actorUserId,
  assigneeName,
  shownOrders,
  extraOrders,
  phoneKey,
  following,
  createCrmHoy,
  createCrmTomorrow,
}: {
  active: InboxConversation | null;
  contextReady: boolean;
  activeFollowup: PhoneFollowupChip | null;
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
  assignees: InboxAssignee[];
  actorUserId: string;
  assigneeName: (userId: string) => string;
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
  following: boolean;
  createCrmHoy: () => void;
  createCrmTomorrow: () => void;
}) {
  return (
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
  );
}
