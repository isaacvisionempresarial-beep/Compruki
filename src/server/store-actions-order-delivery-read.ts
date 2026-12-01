import type { DeliveryDraft } from "@/lib/store-order";

export function readDeliveryForm(formData: FormData): DeliveryDraft {
  const field = (name: string) => String(formData.get(name) ?? "");
  return {
    customerName: field("customerName"), phone: field("phone"),
    document: field("document"), city: field("city"),
    department: field("department"), address: field("address"),
    reference: field("reference"),
  };
}
