import type { LookupOrderState } from "@/server/customer-lookup";

export function LookupScreenFormSubmit({
  pending,
  canSearch,
  orderNumber,
  phoneNumber,
  state,
}: {
  pending: boolean;
  canSearch: boolean;
  orderNumber: string;
  phoneNumber: string;
  state: LookupOrderState;
}) {
  return (
    <>
      {canSearch ? (
        <p className="text-sm leading-5 text-ink">
          Se abre {orderNumber} solo si el celular {phoneNumber} coincide. No cobra ni cambia el total guardado.
        </p>
      ) : null}
      {state.error ? (
        <p role="alert" className="rounded-[10px] bg-danger-tint px-3 py-2 text-sm font-medium text-danger">
          {state.error}
        </p>
      ) : null}
      <nav aria-label="Consulta" className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Consulta</span>
        <button
          type="submit"
          title="Consultar no cobra ni cambia el total guardado."
          disabled={pending || !canSearch}
          className={`inline-flex h-9 scroll-mb-24 sm:min-w-56 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
            pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
          }`}
        >
          {pending ? "Buscando…" : "Ver el pedido · no cobra"}
        </button>
      </nav>
    </>
  );
}