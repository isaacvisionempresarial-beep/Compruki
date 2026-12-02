import { customerProgressNote, customerSizeHoldNote, type CustomerOrder } from "@/lib/store-order";
import type { CustomerSizeChoice } from "@/components/store/confirmation-shared";
export function OrderProgressNotes({ order, sizes }: { order: CustomerOrder; sizes: CustomerSizeChoice[] }) {
  const hold = order.status === "pendiente_confirmacion" ? customerSizeHoldNote(order.lines, sizes) : "";
  const note = customerProgressNote(order.status, order.collected);
  return (
    <>
      {hold ? <p className="mt-2 text-sm leading-5 font-semibold">{hold}</p> : null}
      {note ? <p className="mt-2 text-xs leading-5 text-muted">{note}</p> : null}
    </>
  );
}
