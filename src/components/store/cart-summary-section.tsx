import Link from "next/link";
import { BrandLogo } from "@/components/brand/brand-logo";
import { formatCop } from "@/lib/format";

export function CartSummarySection({
  rowCount,
  payableCount,
  total,
  canContinue,
  blockedHint,
  buyerName,
}: {
  rowCount: number;
  payableCount: number;
  total: number;
  canContinue: boolean;
  blockedHint: string;
  buyerName?: string | null;
}) {
  return (
    <aside
      className="elevate-1 overflow-hidden rounded-[18px] border border-line bg-card lg:sticky lg:top-20"
      aria-label="Resumen de lo que llevas"
    >
      <div className="border-b border-line bg-gradient-to-br from-accent-tint via-card to-card px-3.5 py-3.5">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase lg:sr-only">Resumen</p>
        <p className="text-sm font-semibold text-muted lg:sr-only">Lo que llevas</p>
        <p className="text-xs text-muted lg:mt-0">
          {rowCount === 0
            ? "Sin productos aún"
            : `${payableCount} de ${rowCount} ${rowCount === 1 ? "producto listo" : "productos listos"}`}
        </p>
        <p className="mt-3 text-[11px] font-semibold tracking-[0.04em] text-muted uppercase">Total al recibir</p>
        <p className="store-display mt-0.5 text-[1.85rem] leading-none font-extrabold tracking-tight tabular-nums">
          {formatCop(total)}
        </p>
        <p className="mt-2 text-[11px] leading-4 text-muted">Envío aparte. Confirmar en el pago no cobra.</p>
      </div>
      <div className="space-y-2 px-3.5 py-3">
        {canContinue ? (
          <Link
            href="/tienda/pagar"
            title="Continuar no confirma el pedido ni cobra."
            className="inline-flex h-10 w-full items-center justify-center rounded-[12px] bg-accent px-3 text-sm font-extrabold text-primary-dark shadow-[0_12px_28px_-16px_rgb(37_199_165/0.95)] transition-transform hover:-translate-y-0.5"
          >
            Continuar · pagas al recibir
          </Link>
        ) : rowCount > 0 ? (
          <>
            <button
              type="button"
              disabled
              className="inline-flex h-10 w-full cursor-not-allowed items-center justify-center rounded-[12px] bg-accent px-3 text-sm font-extrabold text-primary-dark opacity-55"
              title="Continuar no confirma el pedido ni cobra."
            >
              Continuar · pagas al recibir
            </button>
            <p className="text-sm leading-5 text-coral-strong">{blockedHint}</p>
          </>
        ) : (
          <Link
            href="/tienda"
            title="Verlos no cambia los precios publicados ni crea un pedido."
            className="inline-flex h-10 w-full items-center justify-center rounded-[12px] bg-primary px-3 text-sm font-semibold text-on-dark"
          >
            Ver productos
          </Link>
        )}
        <p className="text-[11px] leading-4 text-muted">
          {rowCount === 0
            ? "Ver productos no registra pedido ni cobra."
            : buyerName
              ? `Entraste como ${buyerName}. Continuar no confirma ni cobra.`
              : "Para pagar necesitas entrar con tu cuenta. Continuar no confirma ni cobra."}
        </p>
        <Link
          href="/tienda"
          title="Seguir viendo no cambia precios ni crea pedido."
          className="inline-flex text-xs font-semibold text-accent-strong hover:underline"
        >
          Seguir mirando la tienda
        </Link>
      </div>
    </aside>
  );
}

export function CartLayoutHeaders() {
  return (
    <>
      <div className="mb-2 hidden items-end justify-between gap-3 lg:grid lg:grid-cols-[minmax(15rem,17.5rem)_minmax(0,1fr)]">
        <div className="px-0.5">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Resumen</p>
          <p className="mt-0.5 text-base font-bold">Lo que llevas</p>
        </div>
        <div className="flex items-end justify-between gap-3 px-0.5">
          <div>
            <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Productos</p>
            <h2 className="mt-0.5 text-base font-bold">En este carrito</h2>
          </div>
          <BrandLogo className="h-10 max-w-[13.5rem] object-right" />
        </div>
      </div>

      <div className="mb-2 flex items-end justify-between gap-3 px-0.5 lg:hidden">
        <div>
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Carrito</p>
          <h2 className="mt-0.5 text-base font-bold">Resumen y productos</h2>
        </div>
        <BrandLogo className="h-9 max-w-[12rem] object-right" />
      </div>
    </>
  );
}