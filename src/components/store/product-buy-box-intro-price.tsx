import { formatCop } from "@/lib/format";

export function ProductBuyBoxIntroPrice({ price }: { price: number }) {
  return (
    <div className="mt-3 rounded-[14px] border border-line bg-card/70 px-3 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Precio publicado</p><p className="store-display mt-1 text-2xl font-extrabold tracking-tight tabular-nums">{formatCop(price)}</p>
      <p className="mt-1 text-xs leading-5 text-muted">Pagas al recibir. Envío aparte. No es dinero cobrado.</p>
    </div>
  );
}
