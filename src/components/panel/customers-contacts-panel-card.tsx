import Link from "next/link";
import type { CrmContact } from "@/lib/crm-contacts";
import { FOLLOWUP_OPEN_STAGES } from "@/lib/crm-pipeline";
import { orderFocusHref } from "@/lib/store-order";
import {
  crmBtn as btn,
  crmBtnPrimary as btnPrimary,
  crmCtrl as ctrl,
  type BoardFilter,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";
import { createFollowupAction } from "@/server/followup-actions";

export function CustomersContactsPanelCard({
  contact,
  boardFilter,
  assignees,
  tableReady,
  crmProReady,
  canOpenInbox,
}: {
  contact: CrmContact;
  boardFilter: BoardFilter;
  assignees: CrmAssignee[];
  tableReady: boolean;
  crmProReady: boolean;
  canOpenInbox: boolean;
}) {
  return (
    <li className="elevate-1 rounded-[10px] border border-line bg-card px-2.5 py-2">
      <p className="text-[13px] font-semibold">{contact.customerName}</p>
      <p className="mt-0.5 text-[10px] text-muted">
        {contact.phone}
        {contact.openFollowups > 0 ? ` · ${contact.openFollowups} ab.` : ""}
        {" · "}
        {contact.latestOrderNumber}
      </p>
      <form action={createFollowupAction} className="mt-1.5 space-y-1">
        {boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null}
        <input type="hidden" name="phone" value={contact.phone} />
        <input type="hidden" name="customerName" value={contact.customerName} />
        <input type="hidden" name="orderNumber" value={contact.latestOrderNumber} />
        <div className="grid grid-cols-2 gap-1.5">
          <select name="stage" defaultValue="nuevo" disabled={!tableReady} className={ctrl}>
            {FOLLOWUP_OPEN_STAGES.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.label}
              </option>
            ))}
          </select>
          <select
            name="priority"
            defaultValue="normal"
            disabled={!tableReady || !crmProReady}
            className={ctrl}
          >
            <option value="low">Baja</option>
            <option value="normal">Normal</option>
            <option value="high">Alta</option>
          </select>
        </div>
        {crmProReady ? (
          <div className="grid grid-cols-2 gap-1.5">
            <select name="assignedTo" defaultValue="" disabled={!tableReady} className={ctrl}>
              <option value="">Sin asignar</option>
              {assignees.map((person) => (
                <option key={person.userId} value={person.userId}>
                  {person.name}
                </option>
              ))}
            </select>
            <input type="date" name="dueAt" disabled={!tableReady} className={ctrl} title="Vence" />
          </div>
        ) : null}
        <input
          name="note"
          required
          maxLength={400}
          placeholder="Nota del seguimiento"
          disabled={!tableReady}
          className={ctrl}
        />
        <div className="flex flex-wrap gap-1.5">
          <button type="submit" disabled={!tableReady} className={btnPrimary}>
            Crear
          </button>
          {canOpenInbox ? (
            <Link
              href={`/panel/inbox?phone=${encodeURIComponent(contact.phone)}&name=${encodeURIComponent(contact.customerName)}`}
              className={btn}
            >
              Inbox
            </Link>
          ) : null}
          <Link href={orderFocusHref(contact.latestOrderNumber)} className={btn}>
            Pedido
          </Link>
        </div>
      </form>
    </li>
  );
}