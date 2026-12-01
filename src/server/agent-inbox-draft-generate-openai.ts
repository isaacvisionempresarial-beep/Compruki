import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";
import type { InboxReplyDraft } from "@/server/agent-inbox-draft-types";
import { firstNameFrom, scrub } from "@/server/agent-inbox-draft-template";

export async function generateInboxReplyWithOpenAI(input: {
  contactName: string;
  messages: InboxMessage[];
  orders: PhoneOrderChip[];
  botQueue?: null | "handoff" | "escalated";
  template: InboxReplyDraft;
}): Promise<InboxReplyDraft> {
  const { chatJsonCompletion } = await import("@/server/openai-client");
  const recent = input.messages.slice(-8).map((msg) => ({
    dir: msg.direction === "inbound" ? "cliente" : "tienda",
    type: msg.messageType,
    text: msg.body.slice(0, 180),
  }));
  const completion = await chatJsonCompletion({
    system: [
      "Eres AG-07 Gestor de Clientes de COMPRUKI (Inbox WhatsApp, Colombia).",
      "Devuelve SOLO JSON: {message:string}.",
      "message: respuesta corta ≤400 chars, tono claro y respetuoso, español de Colombia.",
      "No inventes guías, fechas de entrega, pagos cobrados ni descuentos.",
      "Pago contra entrega. Nadie cobra en la tienda web.",
      "No menciones Dropi, OpenAI ni que eres una IA.",
      "Si botQueue es handoff/escalated, habla como asesor humano que tomó el chat (sin decir «bot»).",
      "Esto es un borrador: un humano lo revisa y envía.",
    ].join(" "),
    user: JSON.stringify({
      firstName: firstNameFrom(input.contactName) || null,
      orders: input.orders.slice(0, 3),
      botQueue: input.botQueue ?? null,
      recent,
      template: input.template.text,
    }),
    maxTokens: 400,
  });
  if (!completion.ok) return input.template;
  const data = JSON.parse(completion.text) as { message?: unknown };
  const message =
    typeof data.message === "string" ? scrub(data.message).slice(0, 500) : "";
  if (message.length < 12) return input.template;
  return { text: message, via: "openai", costEstimateCop: completion.costEstimateCop };
}
