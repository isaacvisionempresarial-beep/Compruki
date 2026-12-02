import type { CustomerSession } from "@/server/customer-auth-types";
import { ensureCustomerProfile } from "@/server/customer-auth-session-ensure";
import { getAuthUser, userHasPanelMembership } from "@/server/customer-auth-session-membership";
export async function getCustomerSession(): Promise<CustomerSession | null> {
  const user = await getAuthUser();
  if (!user || (await userHasPanelMembership(user.id))) return null;
  const profile = await ensureCustomerProfile(user); return profile ? { user, profile } : null;
}
