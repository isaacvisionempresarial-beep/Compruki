import { NextResponse } from "next/server";
import { getInboxPulse } from "@/server/inbox-pulse";
import { getPanelAccess, hasPermission } from "@/server/panel-auth";

export const dynamic = "force-dynamic";

/** Pulso de no leídos para avisos en cualquier página del panel. */
export async function GET() {
  const access = await getPanelAccess();
  if (!access) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }
  if (!hasPermission(access, "whatsapp_manage")) {
    return NextResponse.json({ unread: 0, latest: null });
  }
  const pulse = await getInboxPulse(access.tenantId);
  return NextResponse.json(pulse);
}
