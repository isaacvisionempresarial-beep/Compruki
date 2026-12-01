const MEDIA_LABEL: Record<string, string> = {
  image: "Imagen",
  audio: "Audio",
  voice: "Audio",
  document: "Documento",
  video: "Video",
  sticker: "Sticker",
  reaction: "Reacción",
};

/** `{nombre}` → " María" o "" si no hay nombre útil. */
export function fillInboxQuickReply(template: string, contactName: string) {
  const first = contactName.trim().split(/\s+/).filter(Boolean)[0] || "";
  const skip = !first || /^57\d+$/.test(first) || /^\d+$/.test(first);
  const nombre = skip ? "" : ` ${first}`;
  return template.replaceAll("{nombre}", nombre);
}

/** Etiqueta corta para tipos no texto en el hilo del Inbox. */
export function inboxMediaLabel(messageType: string) {
  return MEDIA_LABEL[messageType.trim().toLowerCase()] || null;
}

/** Borrador de estado con el pedido más reciente del chat. */
export function orderStatusQuickReply(
  order: { number: string; statusLabel: string },
  contactName: string,
) {
  return fillInboxQuickReply(
    `Hola{nombre}, tu pedido ${order.number} está en: ${order.statusLabel}. ¿Te ayudo con algo más?`,
    contactName,
  );
}
