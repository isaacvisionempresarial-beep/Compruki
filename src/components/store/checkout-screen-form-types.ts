import type { PlaceOrderState } from "@/server/store-actions";
import type { useCheckoutScreen } from "@/components/store/use-checkout-screen";

export type CheckoutScreenFormProps = { checkout: ReturnType<typeof useCheckoutScreen>; formAction: (payload: FormData) => void; state: PlaceOrderState; pending: boolean };
