"use client";

import { useRef, type PointerEvent } from "react";

export function usePhotoCarouselSwipe(multiple: boolean, go: (delta: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!multiple || (event.target as HTMLElement).closest("[data-carousel-control]")) return;
    start.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x, dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true; go(dx < 0 ? 1 : -1);
  }

  function consumeSwipeOnOpen(): boolean {
    const wasSwiped = swiped.current; swiped.current = false;
    return wasSwiped;
  }

  return { onPointerDown, onPointerUp, consumeSwipeOnOpen };
}
