import {
  insertWhatsAppMessage,
  updateWhatsAppDelivery,
  upsertWhatsAppConnection,
} from "@/server/whatsapp/connection";
import { extractInboundBody } from "@/server/whatsapp/webhook-extract";
import type { WebhookPayload } from "@/server/whatsapp/webhook-types";
import { prefetchInboxMediaFromMeta } from "@/server/whatsapp-inbox-media";
import { ensureLeadFromInbound } from "@/server/followups";
import { getPilotTenantId } from "@/server/tenant";

export async function processWhatsAppWebhook(payload: WebhookPayload): Promise<{
  accepted: boolean;
  inbound: number;
  statuses: number;
  ignored: boolean;
}> {
  if (payload.object !== "whatsapp_business_account") {
    return { accepted: true, inbound: 0, statuses: 0, ignored: true };
  }

  const tenantId = await getPilotTenantId();
  let inbound = 0;
  let statuses = 0;
  let templateEvents = 0;
  const templateNotes: string[] = [];

  for (const entry of payload.entry || []) {
    for (const change of entry.changes || []) {
      const value = change.value;
      if (!value) continue;

      if (
        change.field === "message_template_status_update" &&
        value.message_template_name
      ) {
        const event = String(value.event || "UPDATE").toUpperCase();
        const name = String(value.message_template_name);
        const language = String(value.message_template_language || "");
        const reason = String(value.reason || "").trim();
        templateNotes.push(
          `Plantilla ${name}${language ? ` (${language})` : ""} → ${event}${
            reason && reason !== "NONE" ? `: ${reason}` : ""
          }`,
        );
        templateEvents += 1;
        continue;
      }

      for (const status of value.statuses || []) {
        if (!status.id || !status.status) continue;
        if (!["sent", "delivered", "read", "failed"].includes(status.status)) continue;
        const error = status.errors?.[0];
        let detail = error?.error_data?.details || error?.message || error?.title || "";
        if (error?.code === 131047) {
          detail = "Ventana de 24 h cerrada; usa una plantilla aprobada.";
        }
        if (error?.code === 131042) {
          detail = "Configura país, moneda y método de pago en Meta Business.";
        }
        const updated = await updateWhatsAppDelivery(tenantId, status.id, status.status, detail);
        if (!updated) {
          // Envío fuera del panel (p. ej. Meta): rastro en Actividad, no ensucia el Inbox.
          await insertWhatsAppMessage(tenantId, {
            waMessageId: status.id,
            direction: "outbound",
            phone: status.recipient_id || "",
            body: `Estado Meta: ${status.status}${detail ? ` · ${detail}` : ""}`,
            messageType: "status",
            deliveryStatus: status.status,
            deliveryDetail: detail,
            createdBy: "meta-webhook",
          });
        }
        statuses += 1;
      }

      for (const message of value.messages || []) {
        if (!message.id || !message.from) continue;
        const fromPhone = message.from;
        const extracted = extractInboundBody(message);
        if (!extracted) continue;
        const contactName =
          value.contacts?.find((c) => c.wa_id === fromPhone)?.profile?.name?.trim() || "";
        const rowId = await insertWhatsAppMessage(tenantId, {
          waMessageId: message.id,
          direction: "inbound",
          phone: fromPhone,
          contactName,
          body: extracted.body,
          messageType: extracted.messageType,
          deliveryStatus: "received",
          // Sin migración: el media_id de Meta vive en delivery_detail.
          deliveryDetail: extracted.mediaId ? `media:${extracted.mediaId}` : "",
        });
        if (rowId && extracted.mediaId) {
          // No await: el webhook responde rápido; el cache corre en paralelo.
          void prefetchInboxMediaFromMeta(tenantId, rowId, extracted.mediaId);
        }
        await ensureLeadFromInbound({
          tenantId,
          phone: fromPhone,
          customerName: contactName,
          preview: extracted.body,
        }).catch(() => undefined);
        void import("@/server/push/send")
          .then(({ notifyWhatsAppInboundPush }) =>
            notifyWhatsAppInboundPush({
              tenantId,
              phone: fromPhone,
              contactName,
              preview: extracted.body,
            }),
          )
          .catch(() => undefined);
        // Bot AG-11: auto-respuesta sin bloquear el ACK a Meta.
        void (async () => {
          try {
            const { handleWhatsAppBotInbound, runWhatsAppBotMaintenance } = await import(
              "@/server/whatsapp-bot"
            );
            const { listInboxConversationsByPhones } = await import("@/server/whatsapp-inbox");
            const found = await listInboxConversationsByPhones(tenantId, [fromPhone]).catch(
              () => [],
            );
            await handleWhatsAppBotInbound({
              tenantId,
              conversationId: found[0]?.id ?? null,
              phone: fromPhone,
              contactName,
              body: extracted.body,
            });
            await runWhatsAppBotMaintenance(tenantId, {
              reengageLimit: 5,
              handoffLimit: 8,
            });
          } catch {
            /* no tumba el webhook */
          }
        })();
        inbound += 1;
      }
    }
  }

  const receivedSomething = inbound > 0 || statuses > 0 || templateEvents > 0;
  const detailParts = [
    receivedSomething
      ? `Webhook OK · entrantes ${inbound} · estados ${statuses}${
          templateEvents ? ` · plantillas ${templateEvents}` : ""
        }`
      : "Webhook recibido sin mensajes/estados",
    ...templateNotes.slice(0, 3),
    new Date().toISOString(),
  ];
  await upsertWhatsAppConnection(tenantId, {
    status: "verificada",
    touchInbound: inbound > 0,
    touchChecked: true,
    detail: detailParts.filter(Boolean).join(" · "),
    lastError: "",
  });

  return {
    accepted: true,
    inbound,
    statuses,
    ignored: !receivedSomething,
  };
}