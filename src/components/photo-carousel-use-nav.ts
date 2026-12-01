"use client";

import { useRef, useState, type PointerEvent } from "react";

export function usePhotoCarouselNav({
  count,
  index,
  onIndexChange,
}: {
  count: number;
  index?: number;
  onIndexChange?: (index: number) => void;
}) {
  const [inner, setInner] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  const raw = index ?? inner;
  const current = ((raw % count) + count) % count;
  const multiple = count > 1;

  function go(delta: number) {
    const next = (current + delta + count) % count;
    onIndexChange?.(next);
    if (index === undefined) setInner(next);
  }

  function select(itemIndex: number) {
    onIndexChange?.(itemIndex);
    if (index === undefined) setInner(itemIndex);
  }

  function onPointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!multiple) return;
    if ((event.target as HTMLElement).closest("[data-carousel-control]")) return;
    start.current = { x: event.clientX, y: event.clientY };
  }

  function onPointerUp(event: PointerEvent<HTMLDivElement>) {
    if (!start.current) return;
    const dx = event.clientX - start.current.x;
    const dy = event.clientY - start.current.y;
    start.current = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    swiped.current = true;
    go(dx < 0 ? 1 : -1);
  }

  function consumeSwipeOnOpen(): boolean {
    if (swiped.current) {
      swiped.current = false;
      return true;
    }
    return false;
  }

  return { current, multiple, go, select, onPointerDown, onPointerUp, consumeSwipeOnOpen };
}