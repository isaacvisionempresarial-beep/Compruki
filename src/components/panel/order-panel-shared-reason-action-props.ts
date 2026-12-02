import type { StoreOrder } from "@/lib/store-order";
import type { buttonTone } from "@/components/panel/order-panel-shared-primitives";

export type ReasonActionProps = { order: StoreOrder; item: { id: string; label: string; tone: keyof typeof buttonTone }; action: (payload: FormData) => void; pending: boolean; error: string | null };
export type ReasonActionFormProps = ReasonActionProps & { reason: string; setReason: (value: string) => void; spoken: string; canApply: boolean; status?: StoreOrder["status"] };
