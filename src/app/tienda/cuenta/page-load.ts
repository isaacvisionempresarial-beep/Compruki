import { getCustomerSession } from "@/server/customer-auth";
import { listOrdersForCustomer } from "@/server/customer-orders";
import { getLoyaltyBalance, listLoyaltyLedger } from "@/server/loyalty-ledger";
import { getLoyaltySettings } from "@/server/loyalty-settings";

/** Sesión, pedidos, puntos y ruta de retorno segura para la pantalla de cuenta. */
export async function loadAccountPage(next = "") {
  const nextPath = next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/panel") ? next : "/tienda/pagar";
  const session = await getCustomerSession();
  if (!session) return { nextPath, session, orders: [], loyalty: null };
  const [orders, settings, balance, entries] = await Promise.all([
    listOrdersForCustomer(session.user.id),
    getLoyaltySettings(),
    getLoyaltyBalance(session.user.id),
    listLoyaltyLedger(session.user.id),
  ]);
  return { nextPath, session, orders, loyalty: { settings, balance, entries } };
}
