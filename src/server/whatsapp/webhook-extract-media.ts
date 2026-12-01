import type { InboundMessage } from "@/server/whatsapp/webhook-types";

export function extractInboundMedia(
  message: InboundMessage,
): { body: string; messageType: string; mediaId: string } | null {
  if (message.type === "image") {
    const caption = message.image?.caption?.trim();
    return {
      body: caption ? `Imagen · ${caption}` : "Imagen",
      messageType: "image",
      mediaId: message.image?.id?.trim() || "",
    };
  }
  if (message.type === "document") {
    const caption = message.document?.caption?.trim();
    const filename = message.document?.filename?.trim();
    return {
      body: caption || filename || "Documento",
      messageType: "document",
      mediaId: message.document?.id?.trim() || "",
    };
  }
  if (message.type === "video") {
    const caption = message.video?.caption?.trim();
    return {
      body: caption ? `Video · ${caption}` : "Video",
      messageType: "video",
      mediaId: message.video?.id?.trim() || "",
    };
  }
  if (message.type === "audio" || message.type === "voice") {
    return {
      body: "Nota de voz",
      messageType: "audio",
      mediaId: message.audio?.id?.trim() || message.voice?.id?.trim() || "",
    };
  }
  if (message.type === "sticker") {
    return {
      body: "Sticker",
      messageType: "sticker",
      mediaId: message.sticker?.id?.trim() || "",
    };
  }
  return null;
}
