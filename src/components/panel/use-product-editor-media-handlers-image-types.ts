import type { Dispatch, MutableRefObject, RefObject, SetStateAction } from "react";

export type ProductEditorImageHandlerContext = {
  imagesRef: RefObject<HTMLInputElement | null>;
  previewsRef: MutableRefObject<string[]>;
  savedImageCount: number;
  pendingCount: number;
  setPhotoIndex: (value: number) => void;
  setPendingPreviews: Dispatch<SetStateAction<string[]>>;
  setImageError: (value: string | null) => void;
  setImageNote: (value: string | null) => void;
};