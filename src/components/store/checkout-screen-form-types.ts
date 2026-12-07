import type { PlaceOrderState } from "@/server/store-actions";
import type { GroupedPurchaseSettings } from "@/lib/grouped-purchase-types";
import type { LoyaltySettings } from "@/lib/loyalty-types";
import type { CheckoutPaymentMethod, PrepaidPaymentSettings } from "@/lib/prepaid-payment-types";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

export type CheckoutLoyaltyProps = { settings: LoyaltySettings; balance: number } | null;

export type CheckoutScreenFormProps = {
  checkout: ReturnType<typeof useCheckoutScreen>;
  formAction: (payload: FormData) => void;
  state: PlaceOrderState;
  pending: boolean;
  loyalty?: CheckoutLoyaltyProps;
  grouped?: GroupedPurchaseSettings;
  unitDiscountBySku?: Record<string, number>;
  prepaid?: PrepaidPaymentSettings;
  prepaidUnitDiscountBySku?: Record<string, number>;
  initialPaymentMethod?: CheckoutPaymentMethod;
};
