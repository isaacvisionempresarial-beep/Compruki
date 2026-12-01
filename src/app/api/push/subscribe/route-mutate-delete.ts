import { NextResponse } from "next/server";
import { getPanelAccess } from "@/server/panel-auth";
import { deletePushSubscription } from "@/server/push/subscriptions";

export async function deletePushSubscribe(request: Request) {
  const access = await getPanelAccess();
  if (!access) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  let endpoint = "";
  try {
    const body = (await request.json()) as { endpoint?: string };
    endpoint = body.endpoint?.trim() || "";
  } catch {
    /* allow empty → no-op */
  }
  if (!endpoint) {
    return NextResponse.json({ error: "Falta endpoint." }, { status: 400 });
  }

  await deletePushSubscription({
    tenantId: access.tenantId,
    userId: access.user.id,
    endpoint,
  });
  return NextResponse.json({ ok: true });
}
