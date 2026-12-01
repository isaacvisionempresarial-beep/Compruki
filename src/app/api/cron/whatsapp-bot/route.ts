import { runCron } from "@/app/api/cron/whatsapp-bot/route-run";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/** Railway / cron externo: GET o POST con Authorization: Bearer $CRON_SECRET */
export const GET = runCron;
export const POST = runCron;
