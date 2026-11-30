"use client";

import Link from "next/link";
import { FOLLOWUP_OPEN_STAGES, followupStageLabel } from "@/lib/crm-pipeline";
import type { PhoneFollowupChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import {
  inboxBtn as btn,
  inboxBtnDark as btnDark,
  inboxCtrl as ctrl,
  type InboxFilterId,
} from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";

type ActionFn = (payload: FormData) => void;

export function InboxThreadHeader({
  active,
  setMobilePane,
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
  crmById,
  phoneKey,
}: {
  active: InboxConversation;
  setMobilePane: (pane: "list" | "thread") => void;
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
  crmById: Record<string, PhoneFollowupChip>;
  phoneKey: string;
}) {
  return (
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
  );
}