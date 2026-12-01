import type { InboundMessage } from "@/server/whatsapp/webhook-types";

type InboundMedia = { body: string; messageType: string; mediaId: string };
const media = (body: string, messageType: string, id?: string): InboundMedia => ({
  body,
  messageType,
  mediaId: id?.trim() || "",
});

export function extractInboundMedia(message: InboundMessage): InboundMedia | null {
  if (message.type === "image") {
    const caption = message.image?.caption?.trim();
    return media(caption ? `Imagen · ${caption}` : "Imagen", "image", message.image?.id);
  }
  if (message.type === "document") {
    const caption = message.document?.caption?.trim();
    const filename = message.document?.filename?.trim();
    return media(caption || filename || "Documento", "document", message.document?.id);
  }
  if (message.type === "video") {
    const caption = message.video?.caption?.trim();
    return media(caption ? `Video · ${caption}` : "Video", "video", message.video?.id);
  }
  if (message.type === "audio" || message.type === "voice") {
    return media("Nota de voz", "audio", message.audio?.id?.trim() || message.voice?.id);
  }
  if (message.type === "sticker") return media("Sticker", "sticker", message.sticker?.id);
  return null;
}
