import type { InboxMessage } from "@/server/whatsapp-inbox";

export function noteFromLastInbound(messages: InboxMessage[]) {
  const inbound = [...messages]
    .reverse()
    .find((msg) => msg.direction === "inbound" && msg.body.trim());
  const raw = (inbound?.body || "").trim().replace(/\s+/g, " ");
  if (raw.length >= 4) return raw.slice(0, 400);
  return "Seguimiento tras respuesta por WhatsApp";
}