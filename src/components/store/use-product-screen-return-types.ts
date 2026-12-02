import type { Dispatch, RefObject, SetStateAction } from "react";
import type { productScreenDerived } from "@/components/store/use-product-screen-derived";
import type { useProductScreenActions } from "@/components/store/use-product-screen-actions";
type Derived = ReturnType<typeof productScreenDerived>;
type Actions = ReturnType<typeof useProductScreenActions>; export type ProductScreenReturnInput = {
  quantity: number; setQuantity: Dispatch<SetStateAction<number>>; variant: string; variantError: boolean; added: boolean;
  lightboxOpen: boolean; setLightboxOpen: Dispatch<SetStateAction<boolean>>; photo: number; setPhoto: Dispatch<SetStateAction<number>>;
  derived: Derived; dialogRef: RefObject<HTMLDialogElement | null>; already: number; actions: Actions; setVariant: Dispatch<SetStateAction<string>>;
};
