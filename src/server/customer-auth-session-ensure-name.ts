import type { User } from "@supabase/supabase-js";

export function customerDisplayName(user: User): string {
  return (
    (typeof user.user_metadata?.full_name === "string" && user.user_metadata.full_name.trim()) ||
    (typeof user.user_metadata?.name === "string" && user.user_metadata.name.trim()) ||
    user.email?.split("@")[0]?.trim() || "Cliente"
  );
}
