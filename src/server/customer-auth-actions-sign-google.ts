"use server";

import { redirect } from "next/navigation";
import { createServerSupabase } from "@/lib/supabase/server";
import { authAllowed, safeNext, siteOrigin } from "@/server/customer-auth-actions-shared";


export async function customerGoogleSignInAction(formData: FormData) {
  const next = safeNext(String(formData.get("next") ?? ""));
  if (!(await authAllowed("google-oauth"))) {
    redirect(`/tienda/cuenta?error=limite&next=${encodeURIComponent(next)}`);
  }

  const supabase = await createServerSupabase();
  const origin = await siteOrigin();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });

  if (error || !data.url) {
    redirect(`/tienda/cuenta?error=google&next=${encodeURIComponent(next)}`);
  }
  redirect(data.url);
}
