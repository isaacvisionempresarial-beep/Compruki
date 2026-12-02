import { sizeChoiceLabel, type SizeKind } from "@/lib/catalog"; export { confirmQueueNote } from "@/lib/order-size-queue-confirm";

export { pendingSizeHoldPhrase, pendingSizeHolds } from "@/lib/order-size-queue-holds";

export function lineName(line: { title: string; variant?: string; sizeKind?: SizeKind }) { const choice = sizeChoiceLabel(line.sizeKind, line.variant ?? ""); return choice ? `${line.title} · ${choice}` : line.title; }
