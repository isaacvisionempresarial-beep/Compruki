import { redirect } from "next/navigation";
import { orderFocusHref } from "@/lib/store-order";
import { clientesRedirect } from "@/server/followup-actions-shared";

export function redirectAfterCreateFollowup(input: { from: string; orderNumber: string; error: string | null; syncWarning?: string | null; formData: FormData }) {
  if (input.from === "pedido" && input.orderNumber) {
    const base = orderFocusHref(input.orderNumber);
    redirect(input.error ? `${base}?seguimientoError=${encodeURIComponent(input.error.slice(0, 200))}#pedido-crm` : `${base}?seguimiento=1#pedido-crm`);
  }

  if (input.error) redirect(clientesRedirect({ error: input.error.slice(0, 200) }, input.formData));
  redirect(clientesRedirect({ creado: "1", ...(input.syncWarning ? { aviso: "sync" } : {}) }, input.formData));
}
