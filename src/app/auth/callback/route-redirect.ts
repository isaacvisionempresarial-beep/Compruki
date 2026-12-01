import { NextResponse } from "next/server";
import type { User } from "@supabase/supabase-js";
import { ensureCustomerProfile, userHasPanelMembership } from "@/server/customer-auth";

export async function finishAuthCallback(
  user: User,
  origin: string,
  nextParam: string,
  response: NextResponse,
) {
  if (await userHasPanelMembership(user.id)) {
    if (nextParam.includes("nueva-clave") || nextParam.startsWith("/ingresar")) {
      return NextResponse.redirect(`${origin}/ingresar?modo=nueva-clave`);
    }
    if (!nextParam.startsWith("/panel")) {
      return NextResponse.redirect(`${origin}/panel`);
    }
    return response;
  }

  try {
    await ensureCustomerProfile(user);
  } catch {
    /* perfil se reintenta al entrar a cuenta */
  }

  if (nextParam.startsWith("/panel") || nextParam.startsWith("/ingresar")) {
    return NextResponse.redirect(`${origin}/tienda/cuenta`);
  }

  return response;
}
