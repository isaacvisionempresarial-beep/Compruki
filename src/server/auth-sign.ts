"use server";

import { redirect } from "next/navigation";
import { AUTH_BURST_ERROR } from "@/lib/public-limits";
import { createServerSupabase } from "@/lib/supabase/server";
import { authAttemptAllowed } from "@/server/auth-rate";
import type { SignInState } from "@/server/auth-types";

export async function signIn(_state: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Escribe el correo y la contraseña." };
  }

  if (!(await authAttemptAllowed(email))) {
    return { error: AUTH_BURST_ERROR };
  }

  const supabase = await createServerSupabase();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    if (error.message.toLowerCase().includes("email not confirmed")) {
      return { error: "El correo aún no está confirmado en Supabase Auth." };
    }
    return {
      error:
        "Correo o contraseña incorrectos. Si acabas de crear el usuario, usa la contraseña exacta de Supabase (o cámbiala aquí).",
    };
  }

  redirect("/panel");
}

export async function signOut() {
  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  redirect("/ingresar");
}
