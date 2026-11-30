/** Textos cortos para la ventana de 24 h (no son plantillas Meta). */

export type QuickReplyCategory =
  | "saludo"
  | "catalogo"
  | "pedido"
  | "espera"
  | "cierre"
  | "general";

export type InboxQuickReply = {
  id: string;
  category: QuickReplyCategory;
  label: string;
  text: string;
};

export const QUICK_REPLY_CATEGORIES: Array<{ id: QuickReplyCategory; label: string }> = [
  { id: "saludo", label: "Saludo" },
  { id: "catalogo", label: "Catálogo" },
  { id: "pedido", label: "Pedido" },
  { id: "espera", label: "Espera" },
  { id: "cierre", label: "Cierre" },
  { id: "general", label: "General" },
];

/** Semilla / fallback si aún no corre la migración 026. */
export const INBOX_QUICK_REPLIES: InboxQuickReply[] = [
  {
    id: "saludo",
    category: "saludo",
    label: "Saludo",
    text: "Hola{nombre}, gracias por escribirnos a Compruki. ¿En qué te ayudamos?",
  },
  {
    id: "disponibilidad",
    category: "catalogo",
    label: "Disponible",
    text: "Sí, lo tenemos disponible. ¿Para qué ciudad lo necesitas?",
  },
  {
    id: "precio",
    category: "catalogo",
    label: "Precio",
    text: "Te confirmo precio y envío con gusto. ¿Me dices el producto y tu ciudad?",
  },
  {
    id: "pedido",
    category: "pedido",
    label: "Armar pedido",
    text: "Perfecto. Para armar el pedido necesito nombre completo, ciudad, dirección y celular de contacto.",
  },
  {
    id: "espera",
    category: "espera",
    label: "Un momento",
    text: "Dame un momento, lo reviso y te confirmo por aquí.",
  },
  {
    id: "cierre",
    category: "cierre",
    label: "Cierre",
    text: "Quedamos atentos. Cualquier duda nos escribes por este mismo chat.",
  },
];

/** `{nombre}` → " María" o "" si no hay nombre útil. */
export function fillInboxQuickReply(template: string, contactName: string) {
  const first = contactName.trim().split(/\s+/).filter(Boolean)[0] || "";
  const skip = !first || /^57\d+$/.test(first) || /^\d+$/.test(first);
  const nombre = skip ? "" : ` ${first}`;
  return template.replaceAll("{nombre}", nombre);
}

const MEDIA_LABEL: Record<string, string> = {
  image: "Imagen",
  audio: "Audio",
  voice: "Audio",
  document: "Documento",
  video: "Video",
  sticker: "Sticker",
  reaction: "Reacción",
};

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
