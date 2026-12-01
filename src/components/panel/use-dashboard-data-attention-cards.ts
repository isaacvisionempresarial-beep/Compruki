import { summarizeStoreOrders } from "@/lib/store-order";

type StoreSummary = ReturnType<typeof summarizeStoreOrders>;

export function buildDashboardStoreCards(storeSummary: StoreSummary) {
  return [
    { label: "Registrados", ...storeSummary.registered, hint: "Sin cancelados ni devueltos. No es cobro." },
    { label: "Confirmados", ...storeSummary.confirmed, hint: "Ya confirmados. No es cobro." },
    { label: "Entregados", ...storeSummary.delivered, hint: "Estado entregado. No es cobro." },
    { label: "Cobrados", ...storeSummary.collected, hint: "Marcados cobrados. No es utilidad." },
  ];
}
