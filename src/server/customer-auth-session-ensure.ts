import type { User } from "@supabase/supabase-js";
import type { CustomerProfile } from "@/server/customer-auth-types";
import { userHasPanelMembership } from "@/server/customer-auth-session-membership";
import { createCustomerProfile } from "@/server/customer-auth-session-ensure-create";
import { customerDisplayName } from "@/server/customer-auth-session-ensure-name";
import { findCustomerProfile } from "@/server/customer-auth-session-ensure-existing";

export async function ensureCustomerProfile(user: User): Promise<CustomerProfile | null> {
  if (await userHasPanelMembership(user.id)) return null;
  const displayName = customerDisplayName(user);
  return (await findCustomerProfile(user, displayName)) ?? createCustomerProfile(user, displayName);
}
