import type { WebhookPayload } from "@/server/whatsapp/webhook-types";

type Change = NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number];

export function formatTemplateStatusNote(change: Change): string | null {
  const value = change.value;
  if (change.field !== "message_template_status_update" || !value?.message_template_name) return null;
  const event = String(value.event || "UPDATE").toUpperCase();
  const name = String(value.message_template_name);
  const language = String(value.message_template_language || "");
  const reason = String(value.reason || "").trim();
  return `Plantilla ${name}${language ? ` (${language})` : ""} → ${event}${
    reason && reason !== "NONE" ? `: ${reason}` : ""
  }`;
}

export function isTemplateStatusChange(change: Change): boolean {
  return change.field === "message_template_status_update" && Boolean(change.value?.message_template_name);
}
