import { formatCop } from "@/lib/format";
export function CheckoutScreenHeaderCopy({ total }: { total: number }) {
  return (
    <div className="min-w-0">
      <p className="text-[10px] font-bold tracking-[0.1em] text-accent-strong uppercase">Confirmar pedido</p><h1 className="store-display mt-1 text-[1.7rem] leading-tight font-extrabold tracking-[-0.03em]">Datos de entrega</h1>
      <p className="mt-1.5 text-sm leading-5 text-muted">Pago contra entrega. Al confirmar queda pendiente. Nadie cobra aquí.</p><p className="mt-2 inline-flex rounded-[8px] bg-accent/15 px-2 py-0.5 text-xs font-bold text-accent-strong tabular-nums">Total al recibir {formatCop(total)}</p>
    </div>
  );
}
