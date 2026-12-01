import Link from "next/link";
import { orderFocusHref } from "@/lib/store-order";
import { crmBtn as btn } from "@/components/panel/customers-screen-shared";
import { createSuggestedFollowupAction } from "@/server/followup-actions";
import type { CustomersPriorityPanelListItemProps } from "@/components/panel/customers-priority-panel-list-item-props";

export function CustomersPriorityPanelListItem({
  item,
  tableReady,
  boardFilter,
  canOpenInbox,
}: CustomersPriorityPanelListItemProps) {
  return (
    <li className="rounded-[10px] border border-line bg-canvas px-3 py-2">
      <p className="text-sm font-semibold">
        {item.customerName} · {item.orderNumber}
      </p>
      <p className="mt-0.5 text-xs text-muted">{item.reason}</p>
      <form action={createSuggestedFollowupAction} className="mt-2 flex flex-wrap gap-1.5">
        {boardFilter !== "all" ? <input type="hidden" name="f" value={boardFilter} /> : null}
        <input type="hidden" name="phone" value={item.phone} />
        <input type="hidden" name="customerName" value={item.customerName} />
        <input type="hidden" name="orderNumber" value={item.orderNumber} />
        <input type="hidden" name="note" value={item.reason} />
        <input type="hidden" name="stage" value="nuevo" />
        <button type="submit" disabled={!tableReady} className={btn}>
          Guardar en Lead
        </button>
        {item.phone && canOpenInbox ? (
          <Link
            href={`/panel/inbox?phone=${encodeURIComponent(item.phone)}&name=${encodeURIComponent(item.customerName)}`}
            className={btn}
          >
            Inbox
          </Link>
        ) : null}
        <Link href={orderFocusHref(item.orderNumber)} className={btn}>
          Pedido
        </Link>
      </form>
    </li>
  );
}