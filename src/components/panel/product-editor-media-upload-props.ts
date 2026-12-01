import type { ChangeEvent, RefObject } from "react";

export type ProductEditorMediaUploadProps = {
  imagePickerRef: RefObject<HTMLInputElement | null>;
  imagesRef: RefObject<HTMLInputElement | null>;
  videoPickerRef: RefObject<HTMLInputElement | null>;
  videoRef: RefObject<HTMLInputElement | null>;
  savedVideo: boolean;
  videoPreview: string | null;
  onPickImages: (event: ChangeEvent<HTMLInputElement>) => void;
  onPickVideo: (event: ChangeEvent<HTMLInputElement>) => void;
};