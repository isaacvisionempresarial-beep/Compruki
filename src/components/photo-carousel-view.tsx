"use client";

import { PhotoCarouselFrame } from "@/components/photo-carousel-frame";
import type { PhotoCarouselProps } from "@/components/photo-carousel-props";
import { renderPhotoCarouselSlide } from "@/components/photo-carousel-render";
import type { usePhotoCarouselNav } from "@/components/photo-carousel-use-nav";

type Nav = ReturnType<typeof usePhotoCarouselNav>;

export function PhotoCarouselView({
  props,
  nav,
  count,
  failed,
  onError,
}: {
  props: PhotoCarouselProps & {
    singleClassName: string;
    roundedClassName: string;
    openLabel: string;
    openTitle: string;
    photoTitle: string;
    moveTitle: string;
    brokenNote: string;
    priority: boolean;
    compact: boolean;
    dense: boolean;
  };
  nav: Nav;
  count: number;
  failed: Record<string, true>;
  onError: (key: string) => void;
}) {
  const slide = props.slides[nav.current]!;
  return (
    <PhotoCarouselFrame
      label={props.label}
      frameClassName={props.frameClassName}
      roundedClassName={props.roundedClassName}
      multiple={nav.multiple}
      moveTitle={props.moveTitle}
      openTitle={props.openTitle}
      photoTitle={props.photoTitle}
      onOpen={props.onOpen}
      openLabel={props.openLabel}
      onPointerDown={nav.onPointerDown}
      onPointerUp={nav.onPointerUp}
      onGo={nav.go}
      onSelect={nav.select}
      consumeSwipeOnOpen={nav.consumeSwipeOnOpen}
      photo={renderPhotoCarouselSlide({
        slide,
        broken: Boolean(failed[slide.key]),
        multiple: nav.multiple,
        singleClassName: props.singleClassName,
        priority: props.priority,
        current: nav.current,
        photoTitle: props.photoTitle,
        brokenNote: props.brokenNote,
        onOpen: props.onOpen,
        onError: () => onError(slide.key),
      })}
      corner={props.corner}
      slides={props.slides}
      current={nav.current}
      count={count}
      dense={props.dense}
      compact={props.compact}
    />
  );
}
