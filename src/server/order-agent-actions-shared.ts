import { redirect } from "next/navigation";
import { orderFocusHref } from "@/lib/store-order";
import { assertPanelAccess, hasPermission } from "@/server/panel-auth";
export async function requireAgentsAccess() {
  const access = await assertPanelAccess();
  return access && hasPermission(access, "agents_manage") ? access : null;
}
export function orderSectionHref(number: string, section: string, extra: Record<string, string> = {}) {
  const query = new URLSearchParams(extra).toString();
  return `${orderFocusHref(number)}${query ? `?${query}` : ""}#${section}`;
}
export function orderReadingHref(number: string, extra: Record<string, string> = {}) { return orderSectionHref(number, "pedido-lectura", extra); }
export function redirectWithoutAgentsAccess(): never { redirect("/ingresar?error=sin-acceso"); }
export function redirectMissingOrder(): never { redirect("/panel/pedidos"); }
