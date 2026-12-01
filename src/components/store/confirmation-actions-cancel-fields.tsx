export function CustomerCancelFields({ reason, setReason, preview }: { reason: string; setReason: (value: string) => void; preview: string | null }) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cancelar</p>
      <label className="mt-0.5 block text-sm font-semibold" htmlFor="cancel-reason">Cancelar este pedido
        <textarea id="cancel-reason" name="reason" rows={3} maxLength={160} value={reason} onChange={(event) => setReason(event.target.value)} className="mt-1 min-h-20 w-full rounded-[10px] border border-line bg-card px-3 py-2 text-sm font-normal leading-5 focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none" />
      </label>
      <p className="mt-1 text-xs leading-5 text-muted">Solo mientras sigue pendiente. Hasta 160 caracteres. Vacío no cancela. El total guardado no cambia.</p>
      {preview ? <p className="mt-2 text-sm leading-5 text-ink">Si cancelas, ya no se paga al recibir. Nadie cobra aquí y el total guardado no cambia. En tu pedido queda así. <span className="mt-1 block font-normal text-muted">{preview}</span></p> : null}
    </>
  );
}
