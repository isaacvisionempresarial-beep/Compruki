import { formatCop } from "@/lib/format";
import type { LoyaltyLedgerEntry, LoyaltySettings } from "@/lib/loyalty-types";

const reasonLabel: Record<string, string> = {
  earn: "Ganados",
  reverse_earn: "Reverso",
  redeem: "Canje",
  restore_redeem: "Canje devuelto",
  adjust: "Ajuste",
};

export function AccountLoyaltySection({
  balance,
  settings,
  entries,
}: {
  balance: number;
  settings: LoyaltySettings;
  entries: LoyaltyLedgerEntry[];
}) {
  if (!settings.enabled && balance <= 0) return null;
  return (
    <section className="rounded-[24px] border border-line bg-card p-5" aria-labelledby="cuenta-puntos">
      <h2 id="cuenta-puntos" className="store-display text-xl font-semibold tracking-tight">Tus puntos</h2>
      <p className="mt-1 text-sm text-muted">
        Se acumulan cuando tu pedido queda <strong>entregado y cobrado</strong>.
        {settings.excludeShipping ? " Se calcula sobre el valor del producto (sin flete interno)." : ""}
      </p>
      <p className="mt-3 store-display text-3xl font-bold tabular-nums">{balance}</p>
      <p className="mt-1 text-xs text-muted">
        {settings.pointsPer1000Cop} pts / $1.000 · Canje: {formatCop(settings.copPerPoint)} por punto ·
        Mín. {settings.minRedeemPoints} pts · Tope {settings.maxRedeemPercent}%
      </p>
      {entries.length > 0 ? (
        <ul className="mt-4 max-h-48 space-y-2 overflow-y-auto text-sm">
          {entries.map((entry) => (
            <li key={entry.id} className="flex items-start justify-between gap-2 border-t border-line pt-2">
              <span className="min-w-0">
                <span className="font-semibold">{reasonLabel[entry.reason] ?? entry.reason}</span>
                {entry.orderNumber ? <span className="text-muted"> · {entry.orderNumber}</span> : null}
                {entry.note ? <span className="mt-0.5 block text-xs text-muted line-clamp-2">{entry.note}</span> : null}
              </span>
              <span className={`shrink-0 font-bold tabular-nums ${entry.delta >= 0 ? "text-accent-strong" : "text-danger"}`}>
                {entry.delta >= 0 ? `+${entry.delta}` : entry.delta}
              </span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-muted">Aún no hay movimientos. Completa una compra entregada y cobrada.</p>
      )}
    </section>
  );
}
