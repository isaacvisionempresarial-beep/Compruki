export function CheckoutPaymentGatewayButtons() {
  return (
    <div className="rounded-[16px] border border-line bg-subtle px-4 py-3">
      <p className="text-sm font-semibold text-ink">Elige cómo pagar ahora</p>
      <p className="mt-1 text-xs leading-5 text-muted">
        El cobro en línea se conecta en la siguiente fase. Por ahora puedes ver el descuento; para
        completar el pedido usa contra entrega o espera la habilitación.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          disabled
          className="inline-flex h-11 min-w-[8.5rem] flex-1 items-center justify-center rounded-full border border-line bg-card px-4 text-sm font-bold text-ink opacity-70"
          title="Próximamente"
        >
          Wompi
        </button>
        <button
          type="button"
          disabled
          className="inline-flex h-11 min-w-[8.5rem] flex-1 items-center justify-center rounded-full border border-line bg-card px-4 text-sm font-bold text-ink opacity-70"
          title="Próximamente"
        >
          Mercado Pago
        </button>
      </div>
      <p className="mt-2 text-[11px] text-muted">Próximamente · aún no se cobra en la tienda.</p>
    </div>
  );
}
