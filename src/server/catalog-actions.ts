"use server";

export type { ProductLifecycleState, SaveProductState } from "@/server/catalog-actions-types";

export { saveProductAction } from "@/server/catalog-actions-save";

export { deactivateProductAction, deleteProductAction } from "@/server/catalog-actions-lifecycle";