"use client";

import type { MutableRefObject } from "react";
import type { PhoneFollowupChip, PhoneOrderChip } from "@/lib/crm-contacts";
import { cx } from "@/lib/cx";
import { inboxBtn as btn, inboxCtrl as ctrl } from "@/lib/inbox-shared";
import type { InboxConversation } from "@/server/whatsapp-inbox";
import type { InboxAssignee } from "@/server/whatsapp-inbox-actions";
import { InboxCrmStripOrderLinks } from "@/components/panel/inbox-crm-strip-order-links";

type ActionFn = (payload: FormData) => void;

export function InboxCrmStripActiveMeta({
  active,
  activeFollowup,
  openFollowups,
  cycleCrmFollowup,
  crmTriageAdvanceIntentRef,
  crmMetaAction,
  savingCrmMeta,
  assignees,
  shownOrders,
  extraOrders,
  phoneKey,
}: {
  active: InboxConversation | null;
  activeFollowup: PhoneFollowupChip;
  openFollowups: PhoneFollowupChip[];
  cycleCrmFollowup: () => void;
  crmTriageAdvanceIntentRef: MutableRefObject<boolean>;
  crmMetaAction: ActionFn;
  savingCrmMeta: boolean;
  assignees: InboxAssignee[];
  shownOrders: PhoneOrderChip[];
  extraOrders: number;
  phoneKey: string;
}) {
  return (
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
      <InboxCrmStripOrderLinks
        shownOrders={shownOrders}
        extraOrders={extraOrders}
        phoneKey={phoneKey}
        trailing
      />
    </div>
  );
}