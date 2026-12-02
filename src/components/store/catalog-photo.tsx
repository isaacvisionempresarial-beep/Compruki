"use client";

import { useState } from "react";
import { cx } from "@/lib/cx";
import { CatalogPhotoMissing } from "@/components/store/catalog-photo-missing";

/** Miniatura o foto de catálogo; si el archivo falta, muestra Sin foto sin inventar imagen. Ruta local dinámica + Sin foto en onError; next/image no aporta aquí. */
export function CatalogPhoto({ sku, alt, imgClassName, frameClassName, query, note, title }: { sku: string; alt: string; imgClassName: string; frameClassName?: string; query?: string; note?: string; title?: string }) {
  const [failed, setFailed] = useState(false), src = query ? `/tienda/imagen/${sku}?${query}` : `/tienda/imagen/${sku}`;
  return failed ? <CatalogPhotoMissing frameClassName={frameClassName} note={note} title={title} /> : (
    <div className={cx("overflow-hidden bg-subtle", frameClassName)}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} title={title} className={imgClassName} onError={() => setFailed(true)} />
    </div>
  );
}
