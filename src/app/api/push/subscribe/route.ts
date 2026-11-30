import { NextResponse } from "next/server";
import { getPanelAccess } from "@/server/panel-auth";
import {
  deletePushSubscription,
  upsertPushSubscription,
  userHasPushSubscription,
} from "@/server/push/subscriptions";

export const dynamic = "force-dynamic";

type Body = {
  endpoint?: string;
  keys?: { p256dh?: string; auth?: string };
};

export async function GET() {
  const access = await getPanelAccess();
  if (!access) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }
  const subscribed = await userHasPushSubscription(access.tenantId, access.user.id);
  return NextResponse.json({ subscribed });
}

export async function POST(request: Request) {
  const access = await getPanelAccess();
  if (!access) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const result = await upsertPushSubscription({
    tenantId: access.tenantId,
    userId: access.user.id,
    subscription: {
      endpoint: body.endpoint || "",
      keys: body.keys,
    },
    userAgent: request.headers.get("user-agent") || "",
  });

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: Request) {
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
