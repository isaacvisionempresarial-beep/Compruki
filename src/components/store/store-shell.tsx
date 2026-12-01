"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useCart } from "@/components/store/cart-state";
import { StoreShellBody } from "@/components/store/store-shell-body";
import { storeShellRouteFlags } from "@/components/store/store-shell-route";
import { useStoreShellBenefits } from "@/components/store/use-store-shell-benefits";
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
    <StoreShellBody
      identity={identity}
      accountLabel={accountLabel}
      contactHref={contactHref}
      productPage={productPage}
      showBenefits={showBenefits}
      shellWidth={shellWidth}
      ready={ready}
      count={count}
      pathname={pathname}
      home={home}
      order={order}
      cart={cart}
    >
      {children}
    </StoreShellBody>
  );
}
