"use client";

import { useActionState, useState } from "react";
import { validateBuyerNote } from "@/lib/store-order";
import { saveBuyerNoteAction } from "@/server/customer-lookup";
import { noteInitial } from "@/components/store/confirmation-shared";

export function useCustomerBuyerNote(note: string) {
  const [state, action, pending] = useActionState(saveBuyerNoteAction, noteInitial), [value, setValue] = useState(note);
  const checked = validateBuyerNote(value), next = checked.value ?? "", canSave = !checked.error && next !== (validateBuyerNote(note).value ?? "");
  return { action, pending, error: state.error, value, setValue, next, canSave }; }
