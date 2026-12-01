export function CampaignDraftPanelEmpty({ selectedSku }: { selectedSku: string }) {
  return (
    <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
      <p className="mt-0.5 text-sm text-muted">
        {selectedSku
          ? "No hay borrador en memoria para ese SKU. Genera uno otra vez."
          : "Elige un producto y genera el borrador de prueba."}
      </p>
    </div>
  );
}