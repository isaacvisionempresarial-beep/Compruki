type SavedImage = { id: string };

export function productEditorMediaGallerySlides(
  productSku: string | undefined,
  savedImages: SavedImage[],
  pendingPreviews: string[],
) {
  return [
    ...savedImages.map((asset) => ({
      key: asset.id,
      src: `/panel/imagen/${productSku}?m=${asset.id}`,
      alt: "",
    })),
    ...pendingPreviews.map((url) => ({
      key: url,
      src: url,
      alt: "Vista previa de una foto nueva",
    })),
  ];
}