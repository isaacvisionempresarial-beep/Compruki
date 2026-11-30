"use client";

import Link from "next/link";
import { Icon } from "@/components/icons";
import { cx } from "@/lib/cx";

export function StoreShellNav({
  shellWidth,
  home,
  order,
  cart,
  ready,
  count,
}: {
  shellWidth: string;
  home: boolean;
  order: boolean;
  cart: boolean;
  ready: boolean;
  count: number;
}) {
  return (
    <nav
      className="store-chrome-in fixed inset-x-0 bottom-0 z-20 border-t border-line/80 bg-card/92 backdrop-blur-md"
      style={{ animationDelay: "60ms" }}
      aria-label="Tienda"
    >
      <div className={cx("mx-auto grid grid-cols-3", shellWidth)}>
        <Link
          href="/tienda"
          target="_self"
          title="Ir a inicio no cobra ni registra un pedido."
          aria-current={home ? "page" : undefined}
          className={cx(
            "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:text-sm",
            home ? "store-nav-active" : "text-muted",
          )}
        >
          <Icon name="store" className="h-5 w-5" aria-hidden="true" />
          Inicio
        </Link>
        <Link
          href="/tienda/consultar"
          target="_self"
          title="Consultar no cobra ni cambia el total guardado."
          aria-current={order ? "page" : undefined}
          className={cx(
            "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:text-sm",
            order ? "store-nav-active" : "text-muted",
          )}
        >
          <Icon name="orders" className="h-5 w-5" aria-hidden="true" />
          Pedido
        </Link>
        <Link
          href="/tienda/carrito"
          target="_self"
          title="Abrir el carrito no cobra ni registra un pedido."
          aria-current={cart ? "page" : undefined}
          aria-label={ready ? (count === 1 ? "Carrito, 1 producto" : `Carrito, ${count} productos`) : "Carrito"}
          className={cx(
            "flex h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors sm:flex-row sm:gap-2 sm:text-sm",
            cart ? "store-nav-active" : "text-muted",
          )}
        >
          <Icon name="bag" className="h-5 w-5" aria-hidden="true" />
          Carrito
        </Link>
      </div>
    </nav>
  );
}
