"use client";

import { cx } from "@/lib/cx";

export function ProductMarks({
  product,
  inline = false,
}: {
  product: { published: boolean; available: boolean };
  inline?: boolean;
}) {
  const mark = catalogMark(product);
  return (
    <span
      className={cx(
        "inline-flex shrink-0 rounded-[8px] px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        mark.tone === "on" && "bg-accent-tint text-accent-strong",
        mark.tone === "off" && "bg-subtle text-ink",
        mark.tone === "warn" && "bg-warning-tint text-warning",
        !inline && "mt-1",
      )}
    >
      {mark.label}
    </span>
  );
}

export function catalogMark(product: { published: boolean; available: boolean }) {
  if (product.published && product.available) return { label: "En tienda", tone: "on" as const };
  if (product.published && !product.available) return { label: "Publicado no pedible", tone: "warn" as const };
  return { label: "Borrador", tone: "off" as const };
}