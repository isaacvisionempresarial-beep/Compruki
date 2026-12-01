import { getCustomerSession } from "@/server/customer-auth";
import { listOrdersForCustomer } from "@/server/customer-orders";

/** Sesión, pedidos y ruta de retorno segura para la pantalla de cuenta. */
export async function loadAccountPage(next = "") {
  const nextPath = next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/panel") ? next : "/tienda/pagar";
  const session = await getCustomerSession();
  const orders = session ? await listOrdersForCustomer(session.user.id) : [];
  return { nextPath, session, orders };
}
