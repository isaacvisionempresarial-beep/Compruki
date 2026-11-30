import { NextResponse } from "next/server";
import { getPanelAccess } from "@/server/panel-auth";
import { pushVapidConfigured, pushVapidPublicKey } from "@/server/push/env";

export const dynamic = "force-dynamic";

/** Clave pública VAPID para suscribir el navegador del panel. */
export async function GET() {
  const access = await getPanelAccess();
  if (!access) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }
  if (!pushVapidConfigured()) {
    return NextResponse.json(
      { error: "Push no configurado. Faltan VAPID_PUBLIC_KEY / VAPID_PRIVATE_KEY." },
      { status: 503 },
    );
  }
  return NextResponse.json({ publicKey: pushVapidPublicKey() });
}
