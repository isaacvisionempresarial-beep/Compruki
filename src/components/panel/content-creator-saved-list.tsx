import type { SavedContentDraft } from "@/server/agent-content";
import { ContentCreatorSavedListEmpty } from "@/components/panel/content-creator-saved-list-empty";
import { ContentCreatorSavedListItem } from "@/components/panel/content-creator-saved-list-item";

export function ContentCreatorSavedList({ saved }: { saved: SavedContentDraft[] }) {
  return (
    <div className="mt-4"><p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Guardados</p>
      <h3 className="mt-0.5 text-sm font-semibold">Borradores guardados</h3>
      {saved.length === 0 ? <ContentCreatorSavedListEmpty /> : (
        <ul className="mt-2 space-y-2">{saved.map((item) => <ContentCreatorSavedListItem key={item.id} item={item} />)}</ul>
      )}
    </div>
  );
}
