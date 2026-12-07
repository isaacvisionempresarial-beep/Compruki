import { formatCop } from "@/lib/format";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CheckoutPaymentConfirmTools({
  pending,
  canConfirm,
  total,
  paymentMethod = "contra_entrega",
}: {
  pending: boolean;
  canConfirm: boolean;
  total: number;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  if (paymentMethod === "prepago") {
    return (
      <nav aria-label="Pago anticipado" className="mt-4">
        <p className="rounded-[12px] border border-line bg-subtle px-4 py-3 text-sm leading-5 text-muted">
          Elige Wompi o Mercado Pago arriba cuando estén disponibles. Mientras tanto, cambia a{" "}
          <strong className="text-ink">contra entrega</strong> para confirmar el pedido ahora.
        </p>
      </nav>
    );
  }
  return (
    <nav aria-label="Confirmar pedido" className="mt-4 flex flex-wrap items-center gap-2">
      <button
        type="submit"
        disabled={pending || !canConfirm}
        className={`inline-flex h-12 w-full scroll-mb-24 items-center justify-center rounded-full bg-accent px-5 text-sm font-bold text-primary-dark ${
          pending ? "disabled:cursor-wait" : "disabled:cursor-not-allowed disabled:opacity-55"
        }`}
      >
        {pending ? "Registrando…" : `Confirmar · pagas ${formatCop(total)} al recibir`}
      </button>
    </nav>
  );
}
