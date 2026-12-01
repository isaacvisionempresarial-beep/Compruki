export function parsePlaceOrderLines(formData: FormData):
  | { error: string }
  | { lines: Array<{ sku: string; quantity: number; variant?: string }> } {
  try {
    const parsed = JSON.parse(String(formData.get("lines") ?? "[]")) as unknown;
    if (!Array.isArray(parsed)) throw new Error("invalid");
    return {
      lines: parsed.map((line) => {
        const item = line as { sku?: unknown; quantity?: unknown; variant?: unknown };
        return { sku: String(item.sku ?? ""), quantity: Number(item.quantity), variant: String(item.variant ?? "") };
      }),
    };
  } catch {
    return { error: "No se pudo leer el carrito. Vuelve a abrirlo." };
  }
}
