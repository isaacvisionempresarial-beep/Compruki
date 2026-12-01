import { STATUS_LABEL } from "@/lib/demo-data";
import type { CustomerOrder } from "@/lib/store-order";
export function ConfirmationHeroText({ order, heroEyebrow, heroNote }: { order: CustomerOrder; heroEyebrow: string; heroNote: string }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">{heroEyebrow}</p>
      <h1 className="store-display mt-1 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em]">{order.number}</h1>
      <p className="mt-1.5 inline-flex items-center rounded-[8px] bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent-strong">{STATUS_LABEL[order.status]}</p>
      <p className="mt-1.5 text-sm leading-5 text-muted">{heroNote}</p>
    </div>
  );
}
