import type { SizeKind } from "@/lib/catalog";

export function pendingSizeHoldPhrase(count: number, kind: SizeKind, place: "ficha" | "resultado" = "resultado") {
  const noun = kind === "tamano" ? "el tamaño" : "la talla";
  const lead = count === 1 ? `1 pedido pendiente no se confirma: falta ${noun}.` : `${count} pedidos pendientes no se confirman: falta ${noun}.`;
  const tail = place === "ficha" ? "Hasta anotarlo no entra en Rentabilidad." : "Queda fuera de estas cifras.";
  return `${lead} ${tail}`;
}
