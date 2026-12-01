export type FollowupStageId =
  | "nuevo"
  | "contactar"
  | "espera"
  | "negociacion"
  | "pedido"
  | "postventa";

export type FollowupStageDef = {
  id: FollowupStageId;
  label: string;
  hint: string;
};

/** Etapas abiertas del pipeline CRM (seguimientos + inbox WhatsApp). */
export const FOLLOWUP_OPEN_STAGES: readonly FollowupStageDef[] = [
  { id: "nuevo", label: "Lead", hint: "Entró; aún no se contactó." },
  { id: "contactar", label: "Contactar", hint: "Toca escribir o llamar." },
  { id: "espera", label: "En espera", hint: "Ya contactaste; esperas respuesta." },
  { id: "negociacion", label: "Negociación", hint: "Cotizando o cerrando detalles." },
  { id: "pedido", label: "Pedido", hint: "Hay pedido en curso o por confirmar." },
  { id: "postventa", label: "Postventa", hint: "Entrega, soporte o seguimiento." },
] as const;
