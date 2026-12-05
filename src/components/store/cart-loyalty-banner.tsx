import Link from "next/link";
import { formatCop } from "@/lib/format";
import type { LoyaltySettings } from "@/lib/loyalty-types";

export function CartLoyaltyBanner({
  balance,
  settings,
}: {
  balance: number;
  settings: LoyaltySettings;
}) {
  if (!settings.enabled) return null;
  return (
    <div className="mt-3 rounded-[16px] border border-line bg-accent-tint/40 px-3.5 py-3">
      <p className="text-sm font-semibold text-ink">
        {balance > 0 ? (
          <>
            Tienes <span className="tabular-nums">{balance}</span> puntos
            <span className="font-normal text-muted">
              {" "}· valen hasta {formatCop(balance * settings.copPerPoint)} al canjear
            </span>
          </>
        ) : (
          <>Acumula puntos en compras entregadas y cobradas</>
        )}
      </p>
      <p className="mt-1 text-xs leading-5 text-muted">
        {settings.pointsPer1000Cop} pts / $1.000 · Canje desde {settings.minRedeemPoints} pts ·{" "}
        <Link href="/tienda/cuenta" className="font-semibold text-accent-strong underline-offset-2 hover:underline">
          Ver en tu cuenta
        </Link>
      </p>
    </div>
  );
}
