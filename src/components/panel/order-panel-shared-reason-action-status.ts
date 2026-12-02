import type { StoreOrder } from "@/lib/store-order";

export function reasonActionStatus(intent: string): StoreOrder["status"] | null { return intent === "cancelar" ? "cancelado" : intent === "incidencia" ? "incidencia" : intent === "devolver" ? "devuelto" : null; }
