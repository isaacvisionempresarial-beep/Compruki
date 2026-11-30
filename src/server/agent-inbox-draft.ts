import { openAIKeyConfigured } from "@/server/openai-client";
import type { PhoneOrderChip } from "@/lib/crm-contacts";
import type { InboxMessage } from "@/server/whatsapp-inbox";

export type InboxReplyDraft = {
  text: string;
  via: "plantilla" | "openai";
  costEstimateCop: number;
};

function scrub(text: string) {
  return text
    .replace(/\bDropi\b/gi, "")
    .replace(/\bOpenAI\b/gi, "")
    .replace(/\s+/g, " ")
    .trim();
}

function firstNameFrom(contactName: string) {
  const first = contactName.trim().split(/\s+/).filter(Boolean)[0] || "";
  if (!first || /^\d+$/.test(first) || /^57\d+$/.test(first)) return "";
  return first;
}

/** Borrador local sin OpenAI (siempre disponible). */
export function buildInboxReplyTemplate(input: {
  contactName: string;
  messages: InboxMessage[];
  orders: PhoneOrderChip[];
  botQueue?: null | "handoff" | "escalated";
}): InboxReplyDraft {
  const hello = firstNameFrom(input.contactName);
  const greet = hello ? `Hola ${hello}.` : "Hola.";
  const lastInbound = [...input.messages].reverse().find((msg) => msg.direction === "inbound");
  const order = input.orders[0];
  let text: string;
  if (input.botQueue === "handoff" || input.botQueue === "escalated") {
    const snippet = lastInbound?.body?.trim().slice(0, 80);
    text = snippet
      ? `${greet} Ya te atiende un asesor. Sobre «${snippet}»: ¿me confirmas ciudad y qué necesitas para avanzar?`
      : `${greet} Ya te atiende un asesor. ¿En qué te ayudamos para continuar?`;
  } else if (order) {
    text = `${greet} Sobre tu pedido ${order.number} (${order.statusLabel}, ${order.totalLabel}): ¿en qué te ayudo?`;
  } else if (lastInbound?.body?.trim()) {
    const snippet = lastInbound.body.trim().slice(0, 80);
    text = `${greet} Gracias por escribirnos. Recibí tu mensaje («${snippet}»). ¿Me confirmas ciudad y qué necesitas?`;
  } else {
    text = `${greet} Gracias por escribirnos a Compruki. ¿En qué te ayudamos?`;
  }
  return { text: scrub(text).slice(0, 500), via: "plantilla", costEstimateCop: 0 };
}

/**
 * AG-07 · borrador de respuesta WhatsApp para el Inbox.
 * No envía nada; un humano revisa y envía.
 */
export async function generateInboxReplyDraft(input: {
  contactName: string;
  messages: InboxMessage[];
  orders: PhoneOrderChip[];
  botQueue?: null | "handoff" | "escalated";
}): Promise<InboxReplyDraft> {
  const template = buildInboxReplyTemplate(input);
  if (!openAIKeyConfigured()) return template;

  try {
    const { chatJsonCompletion } = await import("@/server/openai-client");
    const recent = input.messages
      .slice(-8)
      .map((msg) => ({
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
        template: template.text,
      }),
      maxTokens: 400,
    });
    if (!completion.ok) return template;
    const data = JSON.parse(completion.text) as { message?: unknown };
    const message =
      typeof data.message === "string" ? scrub(data.message).slice(0, 500) : "";
    if (message.length < 12) return template;
    return { text: message, via: "openai", costEstimateCop: completion.costEstimateCop };
  } catch {
    return template;
  }
}
