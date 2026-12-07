import Link from "next/link";
import { formatCop } from "@/lib/format";
import type { CheckoutPaymentMethod } from "@/lib/prepaid-payment-types";

export function CheckoutScreenHeaderCopy({
  total,
  paymentMethod = "contra_entrega",
}: {
  total: number;
  paymentMethod?: CheckoutPaymentMethod;
}) {
  const prepago = paymentMethod === "prepago";
  return (
    <div className="min-w-0">
      <nav aria-label="Ruta" className="flex items-center gap-2 text-sm text-muted">
        <Link href="/tienda/carrito" className="font-semibold hover:text-accent-strong">
          Carrito
        </Link>
        <span aria-hidden="true">›</span>
        <strong className="font-bold text-ink">Finalizar compra</strong>
      </nav>
      <h1 className="store-display mt-3 text-[1.9rem] leading-tight font-bold tracking-[-0.02em] lg:text-[2.25rem]">
        Finalizar compra
      </h1>
      <p className="mt-1.5 max-w-xl text-sm leading-5 text-muted">
        {prepago
          ? "Pago anticipado con descuento. El cobro en línea (Wompi / Mercado Pago) se conecta en la siguiente fase."
          : "Pago contra entrega. Al confirmar, el pedido queda pendiente de confirmación."}
      </p>
      <p className="mt-3 inline-flex rounded-full bg-accent-tint px-3 py-1 text-xs font-bold text-accent-strong tabular-nums">
        {prepago ? `Total a pagar ahora ${formatCop(total)}` : `Total al recibir ${formatCop(total)}`}
      </p>
    </div>
  );
}
