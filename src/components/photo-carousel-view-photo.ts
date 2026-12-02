import { renderPhotoCarouselSlide } from "@/components/photo-carousel-render";
import type { PhotoCarouselViewProps } from "@/components/photo-carousel-view-props";
export function photoCarouselViewPhoto({ props, nav, failed, onError }: Pick<PhotoCarouselViewProps, "props" | "nav" | "failed" | "onError">) {
  const slide = props.slides[nav.current]!;
  return renderPhotoCarouselSlide({
    slide, broken: Boolean(failed[slide.key]), multiple: nav.multiple, singleClassName: props.singleClassName, priority: props.priority,
    current: nav.current, photoTitle: props.photoTitle, brokenNote: props.brokenNote, onOpen: props.onOpen, onError: () => onError(slide.key),
  });
}
