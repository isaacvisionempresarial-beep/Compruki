"use server";

import { redirect } from "next/navigation";
import { AUTH_BURST_ERROR } from "@/lib/public-limits";
import { createServerSupabase } from "@/lib/supabase/server";
import { authAttemptAllowed } from "@/server/auth-rate";
import { signInErrorMessage } from "@/server/auth-sign-error";
import type { SignInState } from "@/server/auth-types";

export async function signIn(_state: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase(), password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Escribe el correo y la contraseña." };
  if (!(await authAttemptAllowed(email))) return { error: AUTH_BURST_ERROR };
  const { error } = await (await createServerSupabase()).auth.signInWithPassword({ email, password });
  if (error) return { error: signInErrorMessage(error.message) };
  redirect("/panel");
}

export async function signOut() {
  await (await createServerSupabase()).auth.signOut(); redirect("/ingresar");
}
