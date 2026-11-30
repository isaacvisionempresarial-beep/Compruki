/** Cliente Graph API WhatsApp (referencia ConexionIA, adaptado a Compruki). */

export type { MetaJson, WhatsAppTemplateInfo } from "@/server/whatsapp/meta-client-types";
export { MetaApiError } from "@/server/whatsapp/meta-client-types";
export { metaRequest } from "@/server/whatsapp/meta-client-request";
export {
  verifyMetaPhone,
  resolveWhatsAppBusinessAccountId,
  markWhatsAppInboundRead,
  sendWhatsAppText,
  sendWhatsAppTemplate,
} from "@/server/whatsapp/meta-client-messaging";
export { ensureWhatsAppInbound } from "@/server/whatsapp/meta-client-webhook";
export { listWhatsAppTemplates, createWhatsAppTemplate } from "@/server/whatsapp/meta-client-templates";
export { downloadWhatsAppMedia } from "@/server/whatsapp/meta-client-media";