"use client";

import type { Dispatch, SetStateAction } from "react";

export function ProductEditorPricingPublish({
  published,
  setPublished,
  unavailable,
  setUnavailable,
  canManageCommerce,
}: {
  published: boolean;
  setPublished: Dispatch<SetStateAction<boolean>>;
  unavailable: boolean;
  setUnavailable: Dispatch<SetStateAction<boolean>>;
  canManageCommerce: boolean;
}) {
  return (
    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 border-t border-line pt-2 text-sm">
      {canManageCommerce ? (
        <label className="inline-flex items-center gap-2">
          <input
            type="checkbox"
            name="published"
            checked={published}
            className="h-4 w-4"
            onChange={(event) => setPublished(event.target.checked)}
          />
          Publicado en tienda
        </label>
      ) : (
        <span className="text-muted">
          {published ? <input type="hidden" name="published" value="on" /> : null}
          {published ? "Publicado" : "Sin publicar"}
        </span>
      )}
      <label className="inline-flex items-center gap-2">
        <input
          type="checkbox"
          name="unavailable"
          checked={unavailable}
          className="h-4 w-4"
          onChange={(event) => setUnavailable(event.target.checked)}
        />
        No disponible para pedir
      </label>
    </div>
  );
}