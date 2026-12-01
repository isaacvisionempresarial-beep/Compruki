import { redirect } from "next/navigation";
import { agentDeniedRedirect } from "@/server/agent-policy";
import {
  agentesRedirect,
  rentabilidadRedirect,
} from "@/server/agent-panel-actions-shared";

export function redirectAnalystDenied(
  toRentabilidad: boolean,
  focusSku: string,
  reason: string,
  filters: { q: string; categoria: string; sku: string },
) {
  if (toRentabilidad) {
    redirect(
      rentabilidadRedirect({
        marginSku: focusSku || undefined,
        agente: "AG-04",
        agenteError: reason.slice(0, 280),
      }),
    );
  }
  redirect(
    agentDeniedRedirect("AG-04", reason, {
      q: filters.q,
      categoria: filters.categoria,
      sku: filters.sku,
      marginSku: focusSku || undefined,
    }),
  );
}

export function redirectAnalystSuccess(
  toRentabilidad: boolean,
  focusSku: string,
  filters: { q: string; categoria: string; sku: string },
) {
  if (toRentabilidad) {
    redirect(rentabilidadRedirect({ marginSku: focusSku || undefined, lectura: "1" }));
  }
  redirect(
    agentesRedirect({
      q: filters.q,
      categoria: filters.categoria,
      sku: filters.sku,
      marginSku: focusSku || undefined,
      lectura: "1",
    }),
  );
}
