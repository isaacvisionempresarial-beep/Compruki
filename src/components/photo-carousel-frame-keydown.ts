import type { KeyboardEvent } from "react";

export function handlePhotoCarouselKeyDown(
  event: KeyboardEvent<HTMLDivElement>,
  multiple: boolean,
  onGo: (delta: number) => void,
) {
  if (!multiple) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    onGo(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    onGo(-1);
  }
}
