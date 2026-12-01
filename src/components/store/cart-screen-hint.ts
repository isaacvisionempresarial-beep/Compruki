export function cartBlockedHint(gapCount: number, kinds: Set<string | null | undefined>) {
  const only = (kind: string) => kinds.size === 1 && kinds.has(kind);
  if (gapCount === 0) return "Quita lo que ya no se puede pedir para continuar. No entra en el total al recibir ni registra pedido.";
  return `Elige ${only("tamano") ? "el tamaño" : only("talla") ? "la talla" : "la talla o el tamaño"} para continuar. No cambia el precio ni registra pedido.`;
}
