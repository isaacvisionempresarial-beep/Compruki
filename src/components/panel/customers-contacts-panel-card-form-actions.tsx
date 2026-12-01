import Link from "next/link";
import type { CrmContact } from "@/lib/crm-contacts";
import { orderFocusHref } from "@/lib/store-order";
import {
  crmBtn as btn,
  crmBtnPrimary as btnPrimary,
} from "@/components/panel/customers-screen-shared";

export function CustomersContactsPanelCardFormActions({
  contact,
  tableReady,
  canOpenInbox,
}: {
  contact: CrmContact;
  tableReady: boolean;
  canOpenInbox: boolean;
}) {
  return (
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
  );
}
