export function ConfirmationDeliveryHead({ orderId, token }: { orderId: string; token: string }) {
  return (
    <>
      <input type="hidden" name="orderId" value={orderId} />
      <input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Destino</p>
      <h2 className="mt-0.5 text-sm font-semibold">Entrega</h2>
    </>
  ); }
