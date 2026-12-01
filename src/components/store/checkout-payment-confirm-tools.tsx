import { formatCop } from "@/lib/format";

export function CheckoutPaymentConfirmTools({
  pending,
  canConfirm,
  total,
}: {
  pending: boolean;
  canConfirm: boolean;
  total: number;
}) {
  return (
    <nav aria-label="Herramientas" className="mt-3 flex flex-wrap items-center gap-2">
      <span className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Herramientas</span>
      <button
        type="submit"
        title="Confirmar deja el pedido pendiente. Si ya existe o el celular ya tiene 3, no crea otro. Nadie cobra aquí."
        disabled={pending || !canConfirm}
        className={`inline-flex h-9 scroll-mb-24 sm:min-w-56 items-center justify-center rounded-[10px] bg-accent px-3 text-sm font-extrabold text-primary-dark ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
        }`}
      >
        {pending ? "Registrando…" : `Confirmar · pagas ${formatCop(total)} al recibir`}
      </button>
    </nav>
  );
}
