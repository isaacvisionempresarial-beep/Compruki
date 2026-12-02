import { verifyWebhookGet } from "@/app/api/whatsapp/webhook/route-get"; import { handleWebhookPost } from "@/app/api/whatsapp/webhook/route-post-handle"; export const dynamic = "force-dynamic"; export const runtime = "nodejs";
/** Verificación del webhook (Meta → Compruki). */ export const GET = verifyWebhookGet;
/** Eventos entrantes (mensajes y estados de entrega). */ export const POST = handleWebhookPost;
