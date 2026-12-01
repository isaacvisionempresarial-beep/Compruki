"use client";

import type { ReactNode } from "react";

export function PhotoCarouselFrameOpen({
  multiple,
  openLabel,
  openTitle,
  onOpen,
  consumeSwipeOnOpen,
  photo,
}: {
  multiple: boolean;
  openLabel: string;
  openTitle: string;
  onOpen: () => void;
  consumeSwipeOnOpen: () => boolean;
  photo: ReactNode;
}) {
  return (
    <button
      type="button"
      className={
        multiple
          ? "absolute inset-0 cursor-zoom-in border-0 bg-transparent p-0"
          : "block w-full cursor-zoom-in border-0 bg-transparent p-0"
      }
      aria-label={openLabel}
      title={openTitle}
      onClick={() => {
        if (consumeSwipeOnOpen()) return;
        onOpen();
      }}
    >
      {photo}
    </button>
  );
}
