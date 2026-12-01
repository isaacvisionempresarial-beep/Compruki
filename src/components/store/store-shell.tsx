"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useCart } from "@/components/store/cart-state";
import { StoreShellHeader } from "@/components/store/store-shell-header";
import { StoreShellNav } from "@/components/store/store-shell-nav";
import { storeShellRouteFlags } from "@/components/store/store-shell-route";
import { useStoreShellBenefits } from "@/components/store/use-store-shell-benefits";
import { cx } from "@/lib/cx";
import type { StoreIdentity } from "@/lib/store-identity";
import { whatsAppHref } from "@/lib/store-order";
import { useRouteFocus } from "@/lib/use-route-focus";

export function StoreShell({
  children,
  identity = null,
  accountLabel = null,
}: {
  children: ReactNode;
  identity?: StoreIdentity | null;
  /** Primer nombre o usuario si hay sesión de comprador. */
  accountLabel?: string | null;
}) {
  const contactHref =
    identity?.whatsapp && identity.name
      ? whatsAppHref(identity.whatsapp, `Hola. Escribo por ${identity.name}.`)
      : null;
  const pathname = usePathname();
  const { count, ready } = useCart();
  const showBenefits = useStoreShellBenefits();
  useRouteFocus();
  const { home, order, cart, productPage, shellWidth } = storeShellRouteFlags(pathname);

  return (
    <div className="store-surface min-h-dvh">
      <StoreShellHeader
        identity={identity}
        accountLabel={accountLabel}
        contactHref={contactHref}
        productPage={productPage}
        showBenefits={showBenefits}
        shellWidth={shellWidth}
        ready={ready}
        count={count}
      />
      <main
        key={pathname}
        id="contenido"
        tabIndex={-1}
        className={cx("store-page-enter mx-auto px-4 pt-4 pb-[5.25rem] outline-none", shellWidth)}
      >
        {children}
      </main>
      <StoreShellNav
        shellWidth={shellWidth}
        home={home}
        order={order}
        cart={cart}
        ready={ready}
        count={count}
      />
    </div>
  );
}
