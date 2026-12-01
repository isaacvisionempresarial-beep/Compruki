"use client";

import type { Dispatch, SetStateAction } from "react";

type SavedImage = { id: string };

export function ProductEditorMediaGalleryRemove({
  savedImages,
  shownPhoto,
  removed,
  setRemoved,
}: {
  savedImages: SavedImage[];
  shownPhoto: number;
  removed: string[];
  setRemoved: Dispatch<SetStateAction<string[]>>;
}) {
  return (
    <>
      {savedImages.map((asset) => (
        <label
          key={asset.id}
          className={savedImages[shownPhoto]?.id === asset.id ? "mt-1.5 flex items-center gap-2 text-[11px]" : "hidden"}
        >
          <input
            type="checkbox"
            name="removeAsset"
            value={asset.id}
            checked={removed.includes(asset.id)}
            className="h-3.5 w-3.5"
            onChange={(event) =>
              setRemoved((current) =>
                event.target.checked ? [...current, asset.id] : current.filter((id) => id !== asset.id),
              )
            }
          />
          Quitar esta foto al guardar
        </label>
      ))}
    </>
  );
}
