import { runOrderReadingAction } from "@/server/order-agent-actions";

export function OrderReadingPanelForm({ orderNumber, enabled }: { orderNumber: string; enabled: boolean }) {
  return (
    <form action={runOrderReadingAction} className="mt-2">
      <input type="hidden" name="orderNumber" value={orderNumber} />
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-3 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Leer pedido
        </button>
      </nav>
    </form>
  );
}