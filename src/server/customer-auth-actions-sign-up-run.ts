import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import {
  ensureCustomerProfile,
  userHasPanelMembership,
} from "@/server/customer-auth";
import type { CustomerAuthState } from "@/server/customer-auth-actions-types";
import { siteOrigin } from "@/server/customer-auth-actions-shared";

export async function runCustomerSignUp(input: {
  email: string;
  password: string;
  name: string;
  next: string;
}): Promise<CustomerAuthState> {
  const supabase = await createServerSupabase();
  const origin = await siteOrigin();
  const { data, error } = await supabase.auth.signUp({
    email: input.email,
    password: input.password,
    options: {
      data: { full_name: input.name || undefined, compruki_role: "customer" },
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(input.next)}`,
    },
  });

  if (error) {
    return { error: "No se pudo crear la cuenta. Revisa el correo o intenta con Google.", message: null };
  }

  if (data.user && data.session) {
    if (await userHasPanelMembership(data.user.id)) {
      redirect("/panel");
    }
    await ensureCustomerProfile(data.user);
    redirect(input.next);
  }

  return {
    error: null,
    message: "Revisa tu correo para confirmar la cuenta. Luego puedes entrar y continuar el pedido.",
  };
}
