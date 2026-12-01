import type { InboundMessage } from "@/server/whatsapp/webhook-types";
import { extractInboundMedia } from "@/server/whatsapp/webhook-extract-media";

export function extractInboundBody(
  message: InboundMessage,
): { body: string; messageType: string; mediaId: string } | null {
  if (message.type === "text" && message.text?.body?.trim()) {
    return { body: message.text.body.trim(), messageType: "text", mediaId: "" };
  }
  if (message.type === "button" && message.button?.text?.trim()) {
    return { body: message.button.text.trim(), messageType: "button", mediaId: "" };
  }
  const choice =
    message.interactive?.button_reply?.title || message.interactive?.list_reply?.title;
  if (message.type === "interactive" && choice?.trim()) {
    return { body: choice.trim(), messageType: "interactive", mediaId: "" };
  }
  if (message.type === "reaction") {
    const emoji = message.reaction?.emoji?.trim() || "👍";
    return { body: `Reacción: ${emoji}`, messageType: "reaction", mediaId: "" };
  }
  return extractInboundMedia(message);
}
