import type { LookupOrderState } from "@/server/customer-lookup";

export type LookupScreenFormProps = {
  formAction: (payload: FormData) => void; pending: boolean; number: string; setNumber: (value: string) => void; phone: string; setPhone: (value: string) => void;
  orderNumber: string; phoneNumber: string; canSearch: boolean; state: LookupOrderState;
};
