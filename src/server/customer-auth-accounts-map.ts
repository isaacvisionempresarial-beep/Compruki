import type { RegisteredStoreAccount } from "@/server/customer-auth-types";

type AuthUser = {
  id: string;
  email?: string;
  created_at?: string;
  identities?: Array<{ provider?: string }>;
  app_metadata?: { provider?: string; providers?: unknown };
  user_metadata?: { full_name?: unknown; name?: unknown };
};

export function mapRegisteredStoreAccounts(input: {
  users: AuthUser[];
  memberIds: Set<string>;
  profileByUser: Map<
    string,
    { displayName: string; phone: string; emailOrderUpdates: boolean; createdAt: string }
  >;
  orderCountByUser: Map<string, number>;
}): RegisteredStoreAccount[] {
  return input.users
    .filter((user) => !input.memberIds.has(user.id))
    .map((user) => {
      const profile = input.profileByUser.get(user.id);
      const identities = Array.isArray(user.identities) ? user.identities : [];
      const providersMeta = Array.isArray(user.app_metadata?.providers) ? user.app_metadata.providers : [];
      const provider =
        user.app_metadata?.provider === "google" ||
        providersMeta.includes("google") ||
        identities.some((item) => item.provider === "google")
          ? "Google"
          : "Correo";
      const metaName =
        (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
        (typeof user.user_metadata?.name === "string" && user.user_metadata.name.trim()) ||
        "";
      return {
        userId: user.id,
        email: user.email ?? "",
        displayName: (profile?.displayName || metaName || user.email?.split("@")[0] || "Cliente").trim(),
        phone: profile?.phone ?? "",
        provider,
        createdAt: profile?.createdAt || user.created_at || "",
        orderCount: input.orderCountByUser.get(user.id) ?? 0,
        emailOrderUpdates: profile?.emailOrderUpdates !== false,
      };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}
