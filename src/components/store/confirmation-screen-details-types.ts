import type { CustomerImages, CustomerSizeChoice } from "@/components/store/confirmation-shared";
import type { CustomerOrder } from "@/lib/store-order";

export type ConfirmationScreenDetailsProps = { order: CustomerOrder; images: CustomerImages[]; sizes: CustomerSizeChoice[]; token: string; editable: string | false };
