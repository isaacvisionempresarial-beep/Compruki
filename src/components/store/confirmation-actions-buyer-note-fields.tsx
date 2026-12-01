export function CustomerBuyerNoteFields({ orderId, token, value, setValue }: {
  orderId: string; token: string; value: string; setValue: (value: string) => void;
}) {
  return (
    <>
      <input type="hidden" name="orderId" value={orderId} /><input type="hidden" name="token" value={token} />
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Aviso</p>
      <label className="mt-0.5 block text-sm font-semibold" htmlFor="buyer-note">Aviso para la tienda
        <textarea id="buyer-note" name="buyerNote" rows={3} maxLength={160} value={value} onChange={(event) => setValue(event.target.value)}
          className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm font-normal leading-5 focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none" />
      </label>
      <p className="mt-1 text-xs leading-5 text-muted">Opcional. Hasta 160 caracteres. Vacío: se quita. Dejarlo no cobra. El total guardado no cambia.</p>
    </>
  );
}
