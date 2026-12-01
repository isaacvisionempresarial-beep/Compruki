"use client";

import type { Dispatch, SetStateAction } from "react";

export function ProductEditorFieldsVariantsSizeKind({
  sizeKind,
  setSizeKind,
}: {
  sizeKind: string;
  setSizeKind: Dispatch<SetStateAction<string>>;
}) {
  return (
    <div className="mt-1 flex flex-wrap gap-3 text-[11px]">
      <label className="inline-flex items-center gap-1.5">
        <input
          type="radio"
          name="sizeKind"
          value="talla"
          checked={sizeKind === "talla"}
          onChange={() => setSizeKind("talla")}
        />
        Tallas
      </label>
      <label className="inline-flex items-center gap-1.5">
        <input
          type="radio"
          name="sizeKind"
          value="tamano"
          checked={sizeKind === "tamano"}
          onChange={() => setSizeKind("tamano")}
        />
        Tamaños
      </label>
    </div>
  );
}