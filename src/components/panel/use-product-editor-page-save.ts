"use client";

import { useActionState } from "react";
import { saveProductAction, type SaveProductState } from "@/server/catalog-actions";

const initialState: SaveProductState = { error: null, productId: null, message: null };

export function useProductEditorPageSave() {
  return useActionState(saveProductAction, initialState);
}
