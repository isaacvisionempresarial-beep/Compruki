export function readDeliveryForm(formData: FormData) {
  const field = (key: string) => String(formData.get(key) ?? "");
  return {
    id: field("orderId"), token: field("token"),
    input: { customerName: field("customerName"), phone: field("phone"), document: field("document"), city: field("city"), department: field("department"), address: field("address"), reference: field("reference") },
  };
}
