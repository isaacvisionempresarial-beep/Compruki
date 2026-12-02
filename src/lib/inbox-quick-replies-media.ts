const MEDIA_LABEL: Record<string, string> = {
  image: "Imagen", audio: "Audio", voice: "Audio", document: "Documento",
  video: "Video", sticker: "Sticker", reaction: "Reacción",
};

/** Etiqueta corta para tipos no texto en el hilo del Inbox. */
export function inboxMediaLabel(messageType: string) {
  return MEDIA_LABEL[messageType.trim().toLowerCase()] || null;
}
