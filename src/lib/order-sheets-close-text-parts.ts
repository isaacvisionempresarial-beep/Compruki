import { closeSpanPhrase, type CloseBasis, type OrderSpan } from "@/lib/order-close";

export function closeSheetIntro(span: OrderSpan, basis: CloseBasis) {
  const lines = [
    `Cierre · ${closeSpanPhrase(span, basis)}`,
    "Copiar este texto no cobra ni cambia pedidos. Dropi no está conectado: desde aquí no se crea el pedido.",
  ];
  if (span !== "todo" && basis === "movidos") lines.push("El total guardado es el del pedido, no lo cobrado en ese día.");
  return lines;
}

export function closeSheetOutro(lines: string[]) {
  lines.push("Copiar no cobra. El total guardado no cambia.");
  return lines.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}
