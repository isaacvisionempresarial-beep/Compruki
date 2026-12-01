export function CampaignLinkFullCopyStatus({ copied }: { copied: "ok" | "fail" | null }) {
  if (copied === "ok") {
    return (
      <p role="status" className="mt-1 text-xs leading-5 text-accent-strong">
        Pégalo en el anuncio. No crea la campaña, no cambia el precio publicado y no es gasto.
      </p>
    );
  }
  if (copied === "fail") {
    return (
      <p role="alert" className="mt-1 text-xs leading-5 text-danger">
        No se pudo copiar. Selecciona el enlace y cópialo a mano. No cobra.
      </p>
    );
  }
  return null;
}