import { STATUS_LABEL } from "@/lib/demo-data";
import { orderFocusHref, type StoreOrder } from "@/lib/store-order";

export function OrderEditorDeliveryMatches({ phoneMatches }: { phoneMatches: StoreOrder[] }) {
  if (phoneMatches.length === 0) return null;
  return (
    <div className="mt-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">También</p>
      <p className="mt-0.5 text-sm font-semibold">Este celular también está en</p>
      <ul className="mt-1 space-y-1">
        {phoneMatches.map((item) => (
          <li key={item.id}>
            <a href={orderFocusHref(item.number)} className="text-sm font-semibold underline-offset-2 hover:underline">
              {item.number}
            </a>
            <span className="text-sm text-muted"> · {STATUS_LABEL[item.status]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
