import { STATUS_LABEL, type OrderStatus } from "@/lib/demo-data";
import type { StoreOrder } from "@/lib/store-order";

function siteOrigin() {
  return process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3010";
}

export async function sendCustomerOrderStatusEmail(order: StoreOrder, apiKey: string, from: string) {
  const link = `${siteOrigin()}/tienda/pedido/${order.id}?t=${order.viewToken}`;
  const statusLabel = STATUS_LABEL[order.status as OrderStatus] ?? order.status;
  const subject = `Pedido ${order.number}: ${statusLabel}`;
  const text = [
    `Hola ${order.customerName.trim() || "cliente"}.`,
    "",
    `Tu pedido ${order.number} ahora está: ${statusLabel}.`,
    `Consulta el detalle: ${link}`,
    "",
    "COMPRUKI no cobra en este correo. El pago es contra entrega.",
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [order.customerEmail],
        subject,
        text,
      }),
    });
    if (!response.ok) {
      const body = await response.text().catch(() => "");
      console.info("[customer-mail] Resend falló", response.status, body.slice(0, 200));
      return { sent: false, reason: "error" as const };
    }
    return { sent: true as const };
  } catch (err) {
    console.info("[customer-mail] error", err instanceof Error ? err.message : err);
    return { sent: false, reason: "error" as const };
  }
}
