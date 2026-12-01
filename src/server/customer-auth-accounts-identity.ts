export type AuthUser = {
  id: string; email?: string; created_at?: string;
  identities?: Array<{ provider?: string }>; app_metadata?: { provider?: string; providers?: unknown };
  user_metadata?: { full_name?: unknown; name?: unknown };
};

export function authProvider(user: AuthUser): "Google" | "Correo" {
  const identities = Array.isArray(user.identities) ? user.identities : [];
  const providersMeta = Array.isArray(user.app_metadata?.providers) ? user.app_metadata.providers : [];
  const isGoogle = user.app_metadata?.provider === "google" || providersMeta.includes("google") ||
    identities.some((item) => item.provider === "google");
  return isGoogle ? "Google" : "Correo";
}

export function authMetaName(user: AuthUser): string {
  const { full_name: fullName, name } = user.user_metadata ?? {};
  return (typeof fullName === "string" && fullName.trim()) || (typeof name === "string" && name.trim()) || "";
}
