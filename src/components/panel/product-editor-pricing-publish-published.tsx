"use client";

import type { Dispatch, SetStateAction } from "react";

export function ProductEditorPricingPublishPublished({ published, setPublished, canManageCommerce }: { published: boolean; setPublished: Dispatch<SetStateAction<boolean>>; canManageCommerce: boolean }) {
  if (canManageCommerce) return <label className="inline-flex items-center gap-2"><input type="checkbox" name="published" checked={published} className="h-4 w-4" onChange={(event) => setPublished(event.target.checked)} />Publicado en tienda</label>;
  return (
    <span className="text-muted">
      {published ? <input type="hidden" name="published" value="on" /> : null}
      {published ? "Publicado" : "Sin publicar"}
    </span>
  );
}
