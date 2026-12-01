import type { SavedContentDraft } from "@/server/agent-content";
import { ContentCreatorSavedListItem } from "@/components/panel/content-creator-saved-list-item";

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
            <ContentCreatorSavedListItem key={item.id} item={item} />
          ))}
        </ul>
      )}
    </div>
  );
}
