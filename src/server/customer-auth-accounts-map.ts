import type { RegisteredStoreAccount } from "@/server/customer-auth-types";
import { authMetaName, authProvider, type AuthUser } from "@/server/customer-auth-accounts-identity";
type ProfileInfo = { displayName: string; phone: string; emailOrderUpdates: boolean; createdAt: string };
export function mapRegisteredStoreAccounts(input: { users: AuthUser[]; memberIds: Set<string>; orderCountByUser: Map<string, number>; profileByUser: Map<string, ProfileInfo> }): RegisteredStoreAccount[] {
  const { users, memberIds, orderCountByUser, profileByUser } = input;
  return users.filter((user) => !memberIds.has(user.id)).map((user) => {
    const profile = profileByUser.get(user.id);
    return {
      userId: user.id, email: user.email ?? "", displayName: (profile?.displayName || authMetaName(user) || user.email?.split("@")[0] || "Cliente").trim(),
      phone: profile?.phone ?? "", provider: authProvider(user), createdAt: profile?.createdAt || user.created_at || "",
      orderCount: orderCountByUser.get(user.id) ?? 0, emailOrderUpdates: profile?.emailOrderUpdates !== false,
    };
  }).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
