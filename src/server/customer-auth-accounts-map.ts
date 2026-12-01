import type { RegisteredStoreAccount } from "@/server/customer-auth-types";
import { authMetaName, authProvider, type AuthUser } from "@/server/customer-auth-accounts-identity";

export function mapRegisteredStoreAccounts(input: {
  users: AuthUser[]; memberIds: Set<string>;
  profileByUser: Map<string, { displayName: string; phone: string; emailOrderUpdates: boolean; createdAt: string }>;
  orderCountByUser: Map<string, number>;
}): RegisteredStoreAccount[] {
  return input.users
    .filter((user) => !input.memberIds.has(user.id))
    .map((user) => {
      const profile = input.profileByUser.get(user.id);
      return {
        userId: user.id, email: user.email ?? "",
        displayName: (profile?.displayName || authMetaName(user) || user.email?.split("@")[0] || "Cliente").trim(),
        phone: profile?.phone ?? "", provider: authProvider(user),
        createdAt: profile?.createdAt || user.created_at || "",
        orderCount: input.orderCountByUser.get(user.id) ?? 0,
        emailOrderUpdates: profile?.emailOrderUpdates !== false,
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
