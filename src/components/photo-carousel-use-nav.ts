"use client";

import { useState } from "react";
import { usePhotoCarouselSwipe } from "@/components/photo-carousel-use-swipe";

export function usePhotoCarouselNav({ count, index, onIndexChange }: { count: number; index?: number; onIndexChange?: (index: number) => void }) {
  const [inner, setInner] = useState(0);
  const multiple = count > 1;
  const current = (((index ?? inner) % count) + count) % count;
  const go = (delta: number) => select((current + delta + count) % count);
  const { onPointerDown, onPointerUp, consumeSwipeOnOpen } = usePhotoCarouselSwipe(multiple, go);

  function select(itemIndex: number) {
    onIndexChange?.(itemIndex);
    if (index === undefined) setInner(itemIndex);
  }

  return { current, multiple, go, select, onPointerDown, onPointerUp, consumeSwipeOnOpen };
}
