"use client";
import { formatCop } from "@/lib/format";
import { loyaltyRedeemQuote } from "@/lib/loyalty-math";
import type { LoyaltySettings } from "@/lib/loyalty-types";

export function CheckoutLoyaltyRedeem({
  settings,
  balance,
  orderTotal,
  points,
  setPoints,
}: {
  settings: LoyaltySettings;
  balance: number;
  orderTotal: number;
  points: number;
  setPoints: (value: number) => void;
}) {
  if (!settings.enabled || balance <= 0) return null;
  const quote = loyaltyRedeemQuote(settings, balance, orderTotal, points);
  const maxByPercent = Math.floor((orderTotal * settings.maxRedeemPercent) / 100 / settings.copPerPoint);
  const maxPoints = Math.min(balance, maxByPercent);
  return (
    <section className="rounded-[24px] border border-line bg-card p-5" aria-labelledby="puntos-titulo">
      <h2 id="puntos-titulo" className="store-display text-xl font-semibold tracking-tight">Puntos Compruki</h2>
      <p className="mt-1 text-sm text-muted">
        Tienes <span className="font-semibold text-ink tabular-nums">{balance}</span> puntos.
        Cada punto descuenta {formatCop(settings.copPerPoint)}. Máx. {settings.maxRedeemPercent}% del pedido.
      </p>
      <label className="mt-3 block text-xs font-extrabold" htmlFor="pointsToRedeem">Puntos a canjear</label>
      <div className="mt-1.5 flex flex-wrap items-center gap-2">
        <input
          id="pointsToRedeem"
          name="pointsToRedeem"
          type="number"
          min={0}
          max={maxPoints}
          step={1}
          value={points || ""}
          placeholder="0"
          className="h-10 w-28 rounded-[12px] border border-line bg-canvas px-3 text-sm tabular-nums"
          onChange={(event) => setPoints(Math.max(0, Math.floor(Number(event.target.value) || 0)))}
        />
        <button
          type="button"
          className="inline-flex h-10 items-center rounded-full border border-line px-3 text-xs font-semibold hover:bg-subtle"
          onClick={() => setPoints(maxPoints >= settings.minRedeemPoints ? maxPoints : 0)}
        >
          Usar máximo
        </button>
        {points > 0 ? (
          <button type="button" className="text-xs font-semibold text-muted underline" onClick={() => setPoints(0)}>
            Quitar
          </button>
        ) : null}
      </div>
      {points > 0 && quote.error ? (
        <p className="mt-2 text-sm font-semibold text-danger" role="alert">{quote.error}</p>
      ) : null}
      {quote.points > 0 && !quote.error ? (
        <p className="mt-2 text-sm font-semibold text-accent-strong">
          Descuento {formatCop(quote.discountCop)} · Pagas al recibir {formatCop(Math.max(0, orderTotal - quote.discountCop))}
        </p>
      ) : (
        <p className="mt-2 text-xs text-muted">Mínimo para canjear: {settings.minRedeemPoints} puntos.</p>
      )}
    </section>
  );
}
