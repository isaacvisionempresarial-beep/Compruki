import Link from "next/link";
import { formatCop } from "@/lib/format";

export function CheckoutSummarySectionFoot({ total }: { total: number }) {
  return (
    <>
      <p className="mt-3 flex items-baseline justify-between gap-2 border-t border-line pt-3"><span className="text-xs text-muted">Total al recibir</span><span className="text-lg font-extrabold tabular-nums">{formatCop(total)}</span></p>
      <p className="mt-2 text-xs leading-5 text-muted">Pagas al recibir · Envío aparte · Nadie cobra aquí.</p>
      <Link href="/tienda/carrito" title="Volver no confirma el pedido ni cobra." className="mt-3 inline-flex h-9 items-center rounded-[10px] border border-line bg-canvas px-3 text-sm font-semibold text-ink hover:bg-subtle">Volver al carrito</Link>
    </>
  );
}
