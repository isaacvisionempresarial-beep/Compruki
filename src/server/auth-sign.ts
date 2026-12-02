"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { signInError } from "@/server/auth-sign-run";
import type { SignInState } from "@/server/auth-types";

export async function signIn(_state: SignInState, formData: FormData): Promise<SignInState> {
  const error = await signInError(String(formData.get("email") ?? "").trim().toLowerCase(), String(formData.get("password") ?? ""));
  if (error) return { error };
  redirect("/panel");
}

export async function signOut() {
  await (await createServerSupabase()).auth.signOut(); redirect("/ingresar");
}
