"use client";

import { useActionState, useState } from "react"; import { lifecycleInitial } from "@/components/panel/product-editor-shared";
import { deactivateProductAction, deleteProductAction } from "@/server/catalog-actions";

export function useProductDangerZoneState(relatedOrderCount: number) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deleteState, deleteAction, deletePending] = useActionState(deleteProductAction, lifecycleInitial);
  const [deactivateState, deactivateAction, deactivatePending] = useActionState(deactivateProductAction, lifecycleInitial);
  return { canDelete: relatedOrderCount === 0, confirmDelete, setConfirmDelete, deleteState, deleteAction, deletePending, deactivateState, deactivateAction, deactivatePending };
}
