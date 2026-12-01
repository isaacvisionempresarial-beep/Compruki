"use client";

import type { KeyboardEvent, PointerEvent, ReactNode } from "react";
import { PhotoCarouselControls } from "@/components/photo-carousel-controls";
import type { PhotoSlide } from "@/components/photo-carousel-types";

export function PhotoCarouselFrame({
  label,
  frameClassName,
  roundedClassName,
  multiple,
  moveTitle,
  openTitle,
  photoTitle,
  onOpen,
  openLabel,
  onPointerDown,
  onPointerUp,
  onGo,
  onSelect,
  consumeSwipeOnOpen,
  photo,
  corner,
  slides,
  current,
  count,
  dense,
  compact,
}: {
  label: string;
  frameClassName: string;
  roundedClassName: string;
  multiple: boolean;
  moveTitle: string;
  openTitle: string;
  photoTitle: string;
  onOpen?: () => void;
  openLabel: string;
  onPointerDown: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (event: PointerEvent<HTMLDivElement>) => void;
  onGo: (delta: number) => void;
  onSelect: (index: number) => void;
  consumeSwipeOnOpen: () => boolean;
  photo: ReactNode;
  corner?: ReactNode;
  slides: PhotoSlide[];
  current: number;
  count: number;
  dense: boolean;
  compact: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-subtle ${roundedClassName} ${multiple ? `${frameClassName} touch-pan-y` : ""}`}
      role="region"
      aria-roledescription="carrusel"
      aria-label={multiple ? `${label}. ${moveTitle}` : label}
      title={multiple ? moveTitle : onOpen ? openTitle : photoTitle}
      tabIndex={multiple ? 0 : undefined}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
        if (!multiple) return;
        if (event.key === "ArrowRight") {
          event.preventDefault();
          onGo(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          onGo(-1);
        }
      }}
    >
      {onOpen ? (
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
      ) : (
        photo
      )}
      {corner}
      {multiple ? (
        <PhotoCarouselControls
          slides={slides}
          current={current}
          count={count}
          dense={dense}
          compact={compact}
          moveTitle={moveTitle}
          onGo={onGo}
          onSelect={onSelect}
        />
      ) : null}
    </div>
  );
}