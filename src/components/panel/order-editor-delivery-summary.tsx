import Link from "next/link";
import type { StoreOrder } from "@/lib/store-order";

export function OrderEditorDeliverySummary({ order }: { order: StoreOrder }) {
  return (
    <>
      <p className="mt-2 text-sm text-muted">
        {order.phone}
        {order.document ? ` · Cédula ${order.document}` : ""}
        {" · "}
        {order.address}
        {order.reference ? ` · ${order.reference}` : ""}
      </p>
      {order.phone ? (
        <p className="mt-2">
          <Link
            href={`/panel/inbox?phone=${encodeURIComponent(order.phone)}&name=${encodeURIComponent(order.customerName || "")}`}
            className="inline-flex h-8 items-center rounded-[8px] border border-line bg-canvas px-2.5 text-xs font-semibold text-ink hover:bg-subtle"
          >
            Abrir en Inbox
          </Link>
        </p>
      ) : null}
    </>
  );
}
