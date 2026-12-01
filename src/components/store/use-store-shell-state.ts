"use client";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/store/cart-state";
import { storeShellRouteFlags } from "@/components/store/store-shell-route";
import { useStoreShellBenefits } from "@/components/store/use-store-shell-benefits";
import type { StoreIdentity } from "@/lib/store-identity";
import { whatsAppHref } from "@/lib/store-order";
import { useRouteFocus } from "@/lib/use-route-focus";
export function useStoreShellState(identity: StoreIdentity | null) {
  const contactHref = identity?.whatsapp && identity.name ? whatsAppHref(identity.whatsapp, `Hola. Escribo por ${identity.name}.`) : null;
  const pathname = usePathname(), { count, ready } = useCart();
  const showBenefits = useStoreShellBenefits(); useRouteFocus();
  return { contactHref, pathname, count, ready, showBenefits, ...storeShellRouteFlags(pathname) };
}
