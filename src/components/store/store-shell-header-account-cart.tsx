import Link from "next/link";
import { Icon } from "@/components/icons";
import { cx } from "@/lib/cx";
import { StoreShellHeaderAccountLink } from "@/components/store/store-shell-header-account-link";

export function StoreShellHeaderAccountCart({
  accountLabel,
  ready,
  count,
}: {
  accountLabel?: string | null;
  ready: boolean;
  count: number;
}) {
  return (
    <>
      <StoreShellHeaderAccountLink accountLabel={accountLabel} />
      <Link
        href="/tienda/carrito"
        target="_self"
        title="Abrir el carrito no cobra ni registra un pedido."
        aria-label={ready ? (count === 1 ? "Carrito, 1 producto" : `Carrito, ${count} productos`) : "Carrito"}
        className="inline-flex h-10 items-center gap-2 rounded-[12px] border border-line bg-canvas/90 px-3 text-sm font-semibold transition-colors hover:border-accent/40 hover:bg-card"
      >
        <Icon name="bag" className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline" aria-hidden="true">
          Carrito
        </span>
        <span
          className={cx(
            "min-w-5 rounded-[8px] bg-primary px-1.5 text-center text-xs text-on-dark tabular-nums",
            ready && count > 0 ? "store-cart-badge-live" : "",
          )}
          aria-live="polite"
        >
          {ready ? count : 0}
        </span>
      </Link>
    </>
  );
}
