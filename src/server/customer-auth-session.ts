import { redirect } from "next/navigation";
import type { CustomerSession } from "@/server/customer-auth-types";
import { ensureCustomerProfile } from "@/server/customer-auth-session-ensure";
import {
  getAuthUser,
  userHasPanelMembership,
} from "@/server/customer-auth-session-membership";

export { ensureCustomerProfile } from "@/server/customer-auth-session-ensure";
export { getAuthUser, userHasPanelMembership } from "@/server/customer-auth-session-membership";

export async function getCustomerSession(): Promise<CustomerSession | null> {
  const user = await getAuthUser();
  if (!user) return null;
  if (await userHasPanelMembership(user.id)) return null;
  const profile = await ensureCustomerProfile(user);
  if (!profile) return null;
  return { user, profile };
}

export async function assertCustomerSession(): Promise<CustomerSession | null> {
  return getCustomerSession();
}

export async function requireCustomerSession(nextPath = "/tienda/pagar"): Promise<CustomerSession> {
  const session = await getCustomerSession();
  if (!session) {
    const user = await getAuthUser();
    if (user && (await userHasPanelMembership(user.id))) {
      redirect("/panel");
    }
    const next = encodeURIComponent(nextPath.startsWith("/") ? nextPath : `/${nextPath}`);
    redirect(`/tienda/cuenta?next=${next}`);
  }
  return session;
}
