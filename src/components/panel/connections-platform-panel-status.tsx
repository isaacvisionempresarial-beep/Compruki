export function ConnectionsPlatformPanelStatus({ healthOk, tenantPilotOk }: { healthOk: boolean; tenantPilotOk: boolean }) {
  return (
    <>
      <li className="rounded-[10px] border border-line px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Listo</p>
        <p className="mt-0.5 font-semibold">{healthOk ? "OK · /api/health" : "Incompleto"}</p>
      </li>
      <li className="rounded-[10px] border border-line px-3 py-2">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Tienda piloto</p>
        <p className="mt-0.5 font-semibold">{tenantPilotOk ? "tienda-piloto" : "No responde"}</p>
      </li>
    </>
  );
}
