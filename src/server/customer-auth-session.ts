import { redirect } from "next/navigation";
import type { CustomerSession } from "@/server/customer-auth-types";
import { ensureCustomerProfile } from "@/server/customer-auth-session-ensure";
import { getCustomerSession } from "@/server/customer-auth-session-current";
import { getAuthUser, userHasPanelMembership } from "@/server/customer-auth-session-membership";
export { ensureCustomerProfile, getAuthUser, getCustomerSession, userHasPanelMembership };
export async function assertCustomerSession(): Promise<CustomerSession | null> { return getCustomerSession(); }
export async function requireCustomerSession(nextPath = "/tienda/pagar"): Promise<CustomerSession> {
  const session = await getCustomerSession();
  if (session) return session;
  const user = await getAuthUser();
  if (user && (await userHasPanelMembership(user.id))) redirect("/panel");
  redirect(`/tienda/cuenta?next=${encodeURIComponent(nextPath.startsWith("/") ? nextPath : `/${nextPath}`)}`);
}
