import type { InboxQuickReply } from "@/lib/inbox-quick-replies-types";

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
