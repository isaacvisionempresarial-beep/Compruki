import type { ProductImageType } from "@/lib/catalog";

export type ImageUpdate = { kind: "keep" } | { kind: "clear" } | { kind: "set"; bytes: Buffer; type: ProductImageType };

export type MediaUpdate = {
  addImages: { bytes: Buffer; type: ProductImageType }[];
  video: Buffer | null;
  clearVideo: boolean;
  removeIds: string[]; };

export function emptyMedia(): MediaUpdate {
  return { addImages: [], video: null, clearVideo: false, removeIds: [] }; }
