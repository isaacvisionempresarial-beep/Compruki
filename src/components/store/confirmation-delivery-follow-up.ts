import type { CustomerOrder } from "@/lib/store-order";
export function deliveryFollowUp(status: CustomerOrder["status"], hasWhatsApp: boolean) {
  const live = status === "confirmado" || status === "en_preparacion" || status === "en_transporte" || status === "incidencia";
  if (hasWhatsApp) return live ? "Si hay que cambiar la dirección, la tienda te escribe a este celular. También puedes escribirle tú por WhatsApp: se abre a mano y Compruki no envía." : "Puedes escribirle a la tienda por WhatsApp. Se abre a mano: Compruki no envía el mensaje. El total guardado no cambia.";
  if (live) return "Si hay que cambiar la dirección, la tienda te escribe a este celular. No hay WhatsApp público configurado.";
  return "No hay chat ni WhatsApp público configurado.";
}
