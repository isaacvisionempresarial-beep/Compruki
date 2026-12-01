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
