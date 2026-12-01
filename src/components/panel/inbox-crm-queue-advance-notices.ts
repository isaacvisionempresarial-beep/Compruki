import type { InboxFilterId as FilterId } from "@/lib/inbox-shared";

export function crmQueueExhaustedNotice(prefer: FilterId) {
  if (prefer === "overdue") return "No quedan CRM vencidos en la cola.";
  if (prefer === "crmtoday") return "No quedan CRM de hoy en la cola.";
  if (prefer === "crmhigh") return "No quedan CRM de alta en la cola.";
  if (prefer === "crmmine") return "No quedan CRM míos en la cola.";
  return "No quedan seguimientos CRM en la cola.";
}

export function crmQueueFallbackNotice(prefer: FilterId) {
  if (prefer === "overdue") return "Fin de vencidos · siguiendo con CRM abiertos";
  if (prefer === "crmtoday") return "Fin de hoy · siguiendo con CRM abiertos";
  if (prefer === "crmhigh") return "Fin de alta · siguiendo con CRM abiertos";
  if (prefer === "crmmine") return "Fin de míos · siguiendo con CRM abiertos";
  return "Fin de esta cola · siguiendo con CRM abiertos";
}
