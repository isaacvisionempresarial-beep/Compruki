import { formatDay } from "@/lib/format";
import type { StoreOrder } from "@/lib/store-order";

export function BuyerNoteReviewCopy({ order, seen }: { order: StoreOrder; seen: boolean }) {
  return seen ? (
    <p className="text-sm leading-5 text-ink">
      Lo marcaste leído el {formatDay(order.buyerNoteSeenAt?.slice(0, 10) ?? "")}. Si quitas la marca, vuelve a Por
      atender. No envía mensaje. El total guardado no cambia.
    </p>
  ) : (
    <p className="text-sm leading-5 text-ink">
      Márcalo cuando lo hayas leído. Sale de Por atender. No envía mensaje ni cambia el estado. El total guardado
      no cambia.
    </p>
  );
}
