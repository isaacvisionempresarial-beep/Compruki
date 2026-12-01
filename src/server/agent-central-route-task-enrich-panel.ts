import { orderDetailSectionHref } from "@/lib/store-order";
import type { RoutePlan } from "@/server/agent-central-types";
import type { SuggestedLink } from "@/server/agent-central-route-task-enrich-types";

export function enrichPanelRoutes(
  plan: RoutePlan,
  sku: string,
  orderNumber: string | null,
  summary: string[],
  suggestedLinks: SuggestedLink[],
): void {
  if (plan.wantsInbox) {
    summary.push("Inbox/WhatsApp: abre el chat o el bot; Central no envía mensajes solo.");
    suggestedLinks.push({ label: "Abrir Inbox", href: "/panel/inbox" });
    suggestedLinks.push({ label: "Cola Bot", href: "/panel/inbox?f=bot" });
    suggestedLinks.push({ label: "WhatsApp / bot", href: "/panel/whatsapp" });
  }

  if (plan.wantsCrm) {
    summary.push("CRM: seguimientos en Clientes. Central no crea tareas solo.");
    suggestedLinks.push({ label: "Abrir Clientes", href: "/panel/clientes" });
  }

  if (plan.wantsOrders) {
    summary.push(
      orderNumber
        ? `Pedidos: revisa ${orderNumber} (preparar/lectura). Central no cambia el estado solo.`
        : "Pedidos: abre la lista o un pedido concreto. Central no despacha solo.",
    );
    if (orderNumber) {
      suggestedLinks.push({
        label: `Pedido ${orderNumber}`,
        href: orderDetailSectionHref(orderNumber, "pedido-preparar"),
      });
    } else {
      suggestedLinks.push({ label: "Abrir Pedidos", href: "/panel/pedidos" });
    }
  }
}