"use client";

import type { InboxThreadHeaderToolbarProps } from "@/components/panel/inbox-thread-header-toolbar-props";
import { cx } from "@/lib/cx";
import { inboxBtnDark as btnDark, inboxCtrl as ctrl } from "@/lib/inbox-shared";

type Props = Pick<
  InboxThreadHeaderToolbarProps,
  | "active"
  | "assignAction"
  | "assigning"
  | "assigneeName"
  | "activeFollowup"
  | "assignees"
  | "actorUserId"
  | "takeOverAction"
  | "takingOver"
  | "filter"
>;

export function InboxThreadHeaderToolbarAssign({
  active,
  assignAction,
  assigning,
  assigneeName,
  activeFollowup,
  assignees,
  actorUserId,
  takeOverAction,
  takingOver,
  filter,
}: Props) {
  return (
    <>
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
    </>
  );
}