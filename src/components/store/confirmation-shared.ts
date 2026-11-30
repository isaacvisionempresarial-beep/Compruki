import type { SizeKind } from "@/lib/catalog";
import type { BuyerNoteState, CancelCustomerOrderState, ChooseSizeState, CorrectDeliveryState } from "@/server/customer-lookup";

export type CustomerSizeChoice = { sku: string; sizeKind: SizeKind; variants: string[] };
export type CustomerImages = { sku: string; images: { id: string }[] };

export function photosOf(images: CustomerImages[], sku: string) {
  return images.find((item) => item.sku === sku)?.images ?? [];
}

export const fieldClass =
  "h-10 w-full rounded-[10px] border border-line bg-canvas px-3 text-sm focus:border-accent focus:shadow-[0_0_0_3px_rgba(37,199,165,0.12)] focus:outline-none";
export const selectClass = `${fieldClass} disabled:cursor-not-allowed disabled:opacity-60`;

export const cancelInitial: CancelCustomerOrderState = { error: null };
export const noteInitial: BuyerNoteState = { error: null };
export const deliveryInitial: CorrectDeliveryState = { error: null };
export const sizeInitial: ChooseSizeState = { error: null };
