"use server";
import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import { runCustomerSignIn } from "@/server/customer-auth-actions-sign-in-run";
export async function customerSignInAction(_state: CustomerAuthState, formData: FormData): Promise<CustomerAuthState> {
  const text = (key: string) => String(formData.get(key) ?? "");
  const result = await runCustomerSignIn(text("email").trim().toLowerCase(), text("password"), text("next"));
  if ("error" in result) return { error: result.error, message: null };
  redirect(result.redirectTo);
}
export async function customerSignOutAction() {
  await (await createServerSupabase()).auth.signOut(); redirect("/tienda");
}
