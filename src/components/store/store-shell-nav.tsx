"use client";

import { cx } from "@/lib/cx";
import { StoreShellNavLink } from "@/components/store/store-shell-nav-link";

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
        <StoreShellNavLink
          href="/tienda"
          title="Ir a inicio no cobra ni registra un pedido."
          active={home}
          icon="store"
          label="Inicio"
        />
        <StoreShellNavLink
          href="/tienda/consultar"
          title="Consultar no cobra ni cambia el total guardado."
          active={order}
          icon="orders"
          label="Pedido"
        />
        <StoreShellNavLink
          href="/tienda/carrito"
          title="Abrir el carrito no cobra ni registra un pedido."
          active={cart}
          icon="bag"
          label="Carrito"
          ariaLabel={ready ? (count === 1 ? "Carrito, 1 producto" : `Carrito, ${count} productos`) : "Carrito"}
        />
      </div>
    </nav>
  );
}
