import { NextResponse } from "next/server";
import { runWhatsAppBotMaintenance } from "@/server/whatsapp-bot";
import { getPilotTenantId } from "@/server/tenant";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

function cronAuthorized(request: Request) {
  const secret =
    process.env.CRON_SECRET?.trim() || process.env.META_WA_VERIFY_TOKEN?.trim() || "";
  if (!secret) return false;
  const header = request.headers.get("authorization") || "";
  const bearer = header.toLowerCase().startsWith("bearer ")
    ? header.slice(7).trim()
    : "";
  const query = new URL(request.url).searchParams.get("secret")?.trim() || "";
  return bearer === secret || query === secret;
}

async function run(request: Request) {
  if (!cronAuthorized(request)) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }
  try {
    const tenantId = await getPilotTenantId();
    const result = await runWhatsAppBotMaintenance(tenantId, {
      reengageLimit: 20,
      handoffLimit: 30,
    });
    return NextResponse.json({
      ok: true,
      tenantId,
      reengageSent: result.reengage.sent,
      reengageScanned: result.reengage.scanned,
      handoffsEscalated: result.handoffs.escalated,
      handoffsScanned: result.handoffs.scanned,
      at: new Date().toISOString(),
    });
  } catch (error) {
    return NextResponse.json(
      {
        ok: false,
        error: error instanceof Error ? error.message.slice(0, 200) : "cron-fail",
      },
      { status: 500 },
    );
  }
}

/** Railway / cron externo: GET o POST con Authorization: Bearer $CRON_SECRET */
export async function GET(request: Request) {
  return run(request);
}

export async function POST(request: Request) {
  return run(request);
}
