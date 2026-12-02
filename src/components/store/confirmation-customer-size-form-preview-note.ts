export function sizePreviewMissingNote(onlySize: boolean, onlyFit: boolean) {
  return onlySize ? " Con el tamaño anotado, la tienda puede confirmarlo."
    : onlyFit ? " Con la talla anotada, la tienda puede confirmarlo."
      : " Con la talla o el tamaño anotado, la tienda puede confirmarlo.";
}
