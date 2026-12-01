import { CustomersContactsPanelCard } from "@/components/panel/customers-contacts-panel-card";
export { CustomersAccountsPanel } from "@/components/panel/customers-accounts-panel";
import type { CrmContact } from "@/lib/crm-contacts";
import {
  type BoardFilter,
  type CrmAssignee,
} from "@/components/panel/customers-screen-shared";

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
            <CustomersContactsPanelCard
              key={contact.phone}
              contact={contact}
              boardFilter={boardFilter}
              assignees={assignees}
              tableReady={tableReady}
              crmProReady={crmProReady}
              canOpenInbox={canOpenInbox}
            />
          ))}
        </ul>
      )}
    </section>
  );
}