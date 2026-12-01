import type { Dispatch, RefObject, SetStateAction } from "react";
import type { productScreenDerived } from "@/components/store/use-product-screen-derived";
import type { useProductScreenActions } from "@/components/store/use-product-screen-actions";

type Derived = ReturnType<typeof productScreenDerived>;
type Actions = ReturnType<typeof useProductScreenActions>;

export function packProductScreenReturn(input: {
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  variant: string;
  variantError: boolean;
  added: boolean;
  lightboxOpen: boolean;
  setLightboxOpen: Dispatch<SetStateAction<boolean>>;
  photo: number;
  setPhoto: Dispatch<SetStateAction<number>>;
  derived: Derived;
  dialogRef: RefObject<HTMLDialogElement | null>;
  already: number;
  actions: Actions;
  setVariant: Dispatch<SetStateAction<string>>;
}) {
  const { derived, actions, setVariant } = input;
  return {
    quantity: input.quantity,
    setQuantity: input.setQuantity,
    variant: input.variant,
    variantError: input.variantError,
    added: input.added,
    lightboxOpen: input.lightboxOpen,
    setLightboxOpen: input.setLightboxOpen,
    photo: input.photo,
    setPhoto: input.setPhoto,
    slides: derived.slides,
    dialogRef: input.dialogRef,
    descriptionParagraphs: derived.descriptionParagraphs,
    descriptionIsLong: derived.descriptionIsLong,
    pieces: derived.pieces,
    sizeLabelCap: derived.sizeLabelCap,
    needsSizeChoice: derived.needsSizeChoice,
    canBuy: derived.canBuy,
    nextQuantity: derived.nextQuantity,
    capped: derived.capped,
    already: input.already,
    addToCart: actions.addToCart,
    goCheckout: actions.goCheckout,
    selectVariant: (name: string) => actions.selectVariant(name, setVariant),
  };
}
