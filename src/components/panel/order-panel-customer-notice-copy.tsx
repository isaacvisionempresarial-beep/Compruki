import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";
import { FormTools } from "@/components/panel/order-panel-shared";

export function CustomerNoticeCopy({ order, marked }: { order: StoreOrder; marked: boolean }) {
  return marked
    ? <p className="text-sm leading-5 text-ink">Avisaste al cliente el {formatDay(order.customerNotifiedAt?.slice(0, 10) ?? "")}. Desde aquí no se envió. Si quitas la marca, vuelve a la lista de los que faltan por avisar. No envía el mensaje ni abre WhatsApp. El total guardado no cambia.</p>
    : <p className="text-sm leading-5 text-ink">Si marcas, queda anotado que avisaste. El estado del pedido no cambia. No envía el mensaje ni abre WhatsApp. El total guardado no cambia.</p>;
}

export function CustomerNoticeTools({ marked, pending }: { marked: boolean; pending: boolean }) {
  return (
    <FormTools>
      <button type="submit" title="No envía el mensaje ni cobra. El total guardado no cambia." disabled={pending} className="inline-flex h-9 items-center justify-center rounded-[10px] border border-line bg-card px-3 text-sm font-semibold disabled:cursor-wait">{marked ? "Quitar aviso" : "Ya avisé al cliente"}</button>
    </FormTools>
  );
}
