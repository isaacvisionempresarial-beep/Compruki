import { NextResponse } from "next/server";
import { deletePushSubscribe, postPushSubscribe } from "@/app/api/push/subscribe/route-mutate";
import { getPanelAccess } from "@/server/panel-auth";
import { userHasPushSubscription } from "@/server/push/subscriptions";

export const dynamic = "force-dynamic";

export async function GET() {
  const access = await getPanelAccess();
  if (!access) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }
  const subscribed = await userHasPushSubscription(access.tenantId, access.user.id);
  return NextResponse.json({ subscribed });
}

export async function POST(request: Request) {
  return postPushSubscribe(request);
}

export async function DELETE(request: Request) {
  return deletePushSubscribe(request);
}
