import type { ProductScreenReturnInput } from "@/components/store/use-product-screen-return-types";
export function packProductScreenReturn(input: ProductScreenReturnInput) {
  const { derived, actions, setVariant, ...rest } = input;
  return {
    ...rest,
    slides: derived.slides, descriptionParagraphs: derived.descriptionParagraphs, descriptionIsLong: derived.descriptionIsLong,
    pieces: derived.pieces, sizeLabelCap: derived.sizeLabelCap, needsSizeChoice: derived.needsSizeChoice,
    canBuy: derived.canBuy, nextQuantity: derived.nextQuantity, capped: derived.capped, addToCart: actions.addToCart, goCheckout: actions.goCheckout,
    selectVariant: (name: string) => actions.selectVariant(name, setVariant),
  };
}
