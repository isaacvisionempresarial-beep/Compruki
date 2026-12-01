import Link from "next/link";
import { orderFocusHref, type StoreOrder } from "@/lib/store-order";

export function DispatchSheetRowActions({
  order,
  copiedId,
  handoff,
  onCopy,
}: {
  order: StoreOrder;
  copiedId: string | null;
  handoff: string;
  onCopy: (id: string, value: string) => void;
}) {
  return (
    <div className="flex shrink-0 flex-wrap gap-2">
      <Link
        href={orderFocusHref(order.number)}
        className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
      >
        Abrir
      </Link>
      {order.phone ? (
        <Link
          href={`/panel/inbox?phone=${encodeURIComponent(order.phone)}&name=${encodeURIComponent(order.customerName || "")}`}
          className="inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold hover:bg-subtle"
        >
          Inbox
        </Link>
      ) : null}
      <button
        type="button"
        title="Copia datos de este pedido para Dropi. No crea el pedido."
        className="inline-flex h-9 items-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark"
        onClick={() => void onCopy(order.id, handoff)}
      >
        {copiedId === order.id ? "Copiado" : "Copiar este"}
      </button>
    </div>
  );
}
