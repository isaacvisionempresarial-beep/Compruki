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
import type { RegisteredStoreAccount } from "@/server/customer-auth";
import { createFollowupAction } from "@/server/followup-actions";

export function CustomersContactsPanel({
  contacts,
  allContactsEmpty,
  assignees,
  tableReady,
  crmProReady,
  boardFilter,
  canOpenInbox,
}: {
  contacts: CrmContact[];
  /** true cuando no hay contactos en absoluto (vs. filtro vacío). */
  allContactsEmpty: boolean;
  assignees: CrmAssignee[];
  tableReady: boolean;
  crmProReady: boolean;
  boardFilter: BoardFilter;
  canOpenInbox: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="contactos">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Agenda</p>
      <h2 id="contactos" className="mt-0.5 text-sm font-bold">
        Contactos de pedidos
      </h2>
      {allContactsEmpty ? (
        <p className="mt-1.5 text-[11px] text-muted">Aún no hay pedidos con teléfono.</p>
      ) : contacts.length === 0 ? (
        <p className="mt-1.5 text-[11px] text-muted">Ningún contacto coincide con la búsqueda.</p>
      ) : (
        <ul className="mt-2 grid gap-1.5 md:grid-cols-2 xl:grid-cols-3">
          {contacts.map((contact) => (
            <li key={contact.phone} className="elevate-1 rounded-[10px] border border-line bg-card px-2.5 py-2">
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
          ))}
        </ul>
      )}
    </section>
  );
}

export function CustomersAccountsPanel({ accounts }: { accounts: RegisteredStoreAccount[] }) {
  return (
    <details className="mt-6">
      <summary className="cursor-pointer text-sm font-semibold text-muted hover:text-ink">
        Cuentas registradas ({accounts.length})
      </summary>
      {accounts.length === 0 ? (
        <p className="mt-2 text-sm text-muted">Sin compradores registrados.</p>
      ) : (
        <ul className="mt-2 divide-y divide-line overflow-hidden rounded-[12px] border border-line bg-card">
          {accounts.map((account) => (
            <li key={account.userId} className="flex flex-wrap justify-between gap-2 px-3 py-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold">{account.displayName}</p>
                <p className="truncate text-[11px] text-muted">{account.email}</p>
              </div>
              <span className="text-[10px] font-bold tracking-wide text-muted uppercase">
                {account.orderCount > 0 ? `${account.orderCount} pedido(s)` : "Solo cuenta"}
              </span>
            </li>
          ))}
        </ul>
      )}
    </details>
  );
}
