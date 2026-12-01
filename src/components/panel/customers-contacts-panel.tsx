import { CustomersContactsPanelCard } from "@/components/panel/customers-contacts-panel-card";
import type { CustomersContactsPanelProps } from "@/components/panel/customers-contacts-panel-props";
export { CustomersAccountsPanel } from "@/components/panel/customers-accounts-panel";

export function CustomersContactsPanel({
  contacts,
  allContactsEmpty,
  assignees,
  tableReady,
  crmProReady,
  boardFilter,
  canOpenInbox,
}: CustomersContactsPanelProps) {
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