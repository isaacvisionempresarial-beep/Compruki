"use client";

import { ConfirmationScreenBody, type ConfirmationScreenProps } from "@/components/store/confirmation-screen-body";
import { useConfirmationScreenClear } from "@/components/store/confirmation-screen-clear";

export type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";

export function ConfirmationScreen(props: ConfirmationScreenProps) {
  useConfirmationScreenClear(props.justPlaced, props.repeated ?? false);
  return <ConfirmationScreenBody {...props} />;
}
