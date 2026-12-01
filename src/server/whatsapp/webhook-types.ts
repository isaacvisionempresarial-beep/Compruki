import type { InboundMessage } from "@/server/whatsapp/webhook-types-message";
import type { WebhookStatus } from "@/server/whatsapp/webhook-types-status";

export type { InboundMessage } from "@/server/whatsapp/webhook-types-message";

export type WebhookPayload = {
  object?: string;
  entry?: Array<{
    changes?: Array<{
      field?: string;
      value?: {
        contacts?: Array<{ wa_id?: string; profile?: { name?: string } }>;
        messages?: InboundMessage[];
        statuses?: WebhookStatus[];
        event?: string; reason?: string;
        message_template_id?: string; message_template_name?: string; message_template_language?: string;
      };
    }>;
  }>;
};
