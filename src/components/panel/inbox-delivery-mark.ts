/** Marca visual de entrega WhatsApp en burbujas outbound. */
export function inboxDeliveryMark(status: string, outbound: boolean, detail = "") {
  if (!outbound) return null;
  const s = status.toLowerCase();
  if (s === "failed") {
    return {
      text: "!",
      title: detail || "Falló el envío",
      className: "text-[#fecaca]",
    };
  }
  if (s === "read") return { text: "✓✓", title: "Leído", className: "text-[#7dd3fc]" };
  if (s === "delivered") return { text: "✓✓", title: "Entregado", className: "text-on-dark/70" };
  if (s === "sent") return { text: "✓", title: "Enviado a Meta…", className: "text-on-dark/55" };
  return status ? { text: status, title: status, className: "text-on-dark/55" } : null;
}
