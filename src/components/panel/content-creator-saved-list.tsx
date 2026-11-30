import type { SavedContentDraft } from "@/server/agent-content";

export function ContentCreatorSavedList({ saved }: { saved: SavedContentDraft[] }) {
  return (
    <div className="mt-4">
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Guardados</p>
      <h3 className="mt-0.5 text-sm font-semibold">Borradores guardados</h3>
      {saved.length === 0 ? (
        <div className="elevate-1 mt-2 rounded-[14px] border border-line bg-card px-4 py-3">
          <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
          <p className="mt-0.5 text-sm text-muted">
            Aún no hay borradores guardados. Si falla al guardar, ejecuta{" "}
            <span className="font-semibold">005_content_drafts.sql</span>.
          </p>
        </div>
      ) : (
        <ul className="mt-2 space-y-2">
          {saved.map((item) => (
            <li key={item.id} className="rounded-[14px] border border-line bg-card px-4 py-2.5 text-sm">
              <p className="font-semibold">
                {item.productSku} · {item.channel}
                <span className="ml-2 text-xs font-medium text-muted">{item.source}</span>
                <span className="ml-2 text-xs font-medium text-muted">
                  ·{" "}
                  {item.reviewStatus === "approved"
                    ? "aprobado"
                    : item.reviewStatus === "rejected"
                      ? "rechazado"
                      : "pendiente"}
                </span>
              </p>
              <p className="mt-0.5 text-muted">{item.title}</p>
              {item.reviewStatus === "approved" ? (
                <p className="mt-0.5 text-xs text-muted">
                  Escribió el texto en el catálogo. El precio y la publicación no cambiaron.
                </p>
              ) : item.reviewStatus === "rejected" ? null : (
                <p className="mt-0.5 text-xs text-muted">Guardado para revisión. No se publicó. El precio no cambia.</p>
              )}
              <p className="mt-0.5 text-xs text-muted">
                Guardó {item.authorName || "el panel"} ·{" "}
                <time dateTime={item.createdAt}>
                  {new Date(item.createdAt).toLocaleString("es-CO", {
                    dateStyle: "short",
                    timeStyle: "short",
                  })}
                </time>
              </p>
              {item.reviewedAt ? (
                <p className="mt-0.5 text-xs text-muted">
                  {item.reviewStatus === "rejected" ? "Rechazó" : "Aprobó"} {item.reviewedBy || "el panel"} ·{" "}
                  <time dateTime={item.reviewedAt}>
                    {new Date(item.reviewedAt).toLocaleString("es-CO", {
                      dateStyle: "short",
                      timeStyle: "short",
                    })}
                  </time>
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}