import type { extractInboundBody } from "@/server/whatsapp/webhook-extract"; import type { WebhookPayload } from "@/server/whatsapp/webhook-types"; export type WebhookValue = NonNullable<NonNullable<NonNullable<WebhookPayload["entry"]>[number]["changes"]>[number]["value"]>;
export type WebhookMessage = NonNullable<WebhookValue["messages"]>[number];
export type ExtractedInbound = NonNullable<ReturnType<typeof extractInboundBody>>;
