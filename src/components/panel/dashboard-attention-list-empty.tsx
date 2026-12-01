"use client";

export function DashboardAttentionListEmpty({ attentionEmpty }: { attentionEmpty: boolean }) {
  return (
    <div className="elevate-1 mt-2 rounded-[12px] border border-line bg-card px-3 py-2">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">
        {attentionEmpty
          ? "No hay pedidos esperando un dato o una herramienta."
          : "Ningún pedido de la cola coincide con la búsqueda."}
      </p>
    </div>
  );
}
