export function buyerNoteQueueNote(order: { buyerNote?: string }) {
  const text = order.buyerNote?.trim() ?? "";
  if (!text) return "El cliente dejó un aviso. Léelo en el pedido. El total guardado no cambia.";
  const clipped = text.length > 120 ? `${text.slice(0, 117).trimEnd()}…` : text;
  return `${clipped} El total guardado no cambia.`;
}
