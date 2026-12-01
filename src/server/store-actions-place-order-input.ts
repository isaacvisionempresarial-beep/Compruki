import { normalizePhone, type CheckoutInput } from "@/lib/store-order";
import { campaignSkusFrom } from "@/server/store-actions-shared";

export function placeOrderCheckoutInput(formData: FormData, lines: CheckoutInput["lines"]): CheckoutInput {
  const field = (name: string) => String(formData.get(name) ?? "");
  return {
    idempotencyKey: field("idempotencyKey"), customerName: field("customerName"),
    phone: normalizePhone(field("phone")), document: field("document"),
    city: field("city"), department: field("department"), address: field("address"), reference: field("reference"),
    accepted: formData.get("accepted") === "on", lines,
    campaignSkus: campaignSkusFrom(formData.get("campaignSkus")),
  };
}
