import type { User } from "@supabase/supabase-js";
import { createAdminSupabase } from "@/lib/supabase/admin";
import { createServerSupabase } from "@/lib/supabase/server";

/** True si el usuario es miembro del panel (owner/operator). */
export async function userHasPanelMembership(userId: string): Promise<boolean> {
  const { data } = await createAdminSupabase().from("memberships").select("id").eq("user_id", userId).limit(1).maybeSingle();
  return Boolean(data?.id);
}

export async function getAuthUser(): Promise<User | null> {
  const { data, error } = await (await createServerSupabase()).auth.getUser();
  return error || !data.user ? null : data.user;
}
