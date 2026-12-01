import { routeCentralAction } from "@/server/central-actions";

export function CentralRouterPanelForm({
  defaultIntent,
  enabled,
}: {
  defaultIntent: string;
  enabled: boolean;
}) {
  return (
    <form
      action={routeCentralAction}
      className="elevate-1 mt-3 grid gap-2 rounded-[14px] border border-line bg-card px-4 py-3 sm:grid-cols-[1fr_auto]"
    >
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase sm:col-span-2">Consulta</p>
      <label className="block">
        <span className="mb-1 block text-sm font-semibold">Intención o SKU</span>
        <input
          name="intent"
          defaultValue={defaultIntent}
          disabled={!enabled}
          placeholder="Ej. margen LAM-MES-01, borrador faja, buscar ropa"
          className="h-10 w-full rounded-[10px] border border-line bg-card px-3 text-sm focus:border-accent focus:outline-none disabled:opacity-55"
        />
      </label>
      <nav aria-label="Consulta" className="flex flex-wrap items-end gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          disabled={!enabled}
          className="inline-flex h-9 items-center justify-center rounded-[10px] bg-primary px-4 text-sm font-semibold text-on-dark hover:bg-primary-soft disabled:opacity-55"
        >
          Enrutar
        </button>
      </nav>
    </form>
  );
}
