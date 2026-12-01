export function SyncQueuePanelHead({ blocked, notices, reconciled, tableReady, tableDetail }: { blocked: number; notices: number; reconciled: number; tableReady: boolean; tableDetail: string }) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Cola</p>
      <h2 id="cola-dropi" className="mt-0.5 scroll-mt-24 text-base font-bold">Cola de envío ({blocked} bloqueados · {notices} avisos · {reconciled} conciliados)</h2>
      <p className="mt-0.5 text-xs leading-5 text-muted">
        {tableReady
          ? "Dejar un pedido aquí no lo envía a Dropi. Un aviso operativo no se reintenta ni le llega al cliente. Anotar el número lo concilia. El total guardado no cambia."
          : tableDetail}
      </p>
    </>
  );
}
