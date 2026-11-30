"use client";

import {
  PendingApprovalRow,
  PendingApprovalsReadinessBanners,
} from "@/components/panel/pending-approvals-row";
import type { PendingApproval } from "@/server/agent-central";

export function PendingApprovalsPanel({
  items,
  canApproveCatalog = false,
  productQuestionsReady = true,
  followupsReady = true,
}: {
  items: PendingApproval[];
  canApproveCatalog?: boolean;
  productQuestionsReady?: boolean;
  followupsReady?: boolean;
}) {
  return (
    <section className="mt-4" aria-labelledby="pendientes-humanos">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Bandeja</p>
      <h2 id="pendientes-humanos" className="mt-0.5 scroll-mt-24 text-base font-bold">
        Pendientes humanos
      </h2>
      <p className="mt-1 text-sm text-muted">
        Bandeja de AG-01. Solo el propietario aprueba un borrador o anota una respuesta de ficha en el catálogo. Un operador
        puede rechazar. Pedidos (preparar, despachar, entregar, cobrar, incidencias) se atienden en Pedidos; seguimientos CRM en
        Clientes.
      </p>

      <PendingApprovalsReadinessBanners productQuestionsReady={productQuestionsReady} followupsReady={followupsReady} />

      {items.length === 0 ? (
        <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            {productQuestionsReady
              ? "No hay pendientes humanos ahora. Pedidos en cola, borradores, preguntas de ficha y seguimientos CRM entran aquí."
              : "Sin product_questions no se listan preguntas. Los pedidos, borradores y seguimientos sí pueden aparecer."}
          </p>
        </div>
      ) : (
        <ul className="mt-3 space-y-2">
          {items.map((item) => (
            <PendingApprovalRow key={`${item.kind}-${item.id}`} item={item} canApproveCatalog={canApproveCatalog} />
          ))}
        </ul>
      )}
    </section>
  );
}