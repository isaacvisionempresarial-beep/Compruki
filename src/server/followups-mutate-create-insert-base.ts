import type { FollowupStageId } from "@/lib/crm-pipeline";

export function buildFollowupInsertBase(input: {
  tenantId: string;
  phone: string;
  customerName: string;
  orderNumber: string;
  note: string;
  stage: FollowupStageId;
  createdBy: string;
}) {
  return {
    tenant_id: input.tenantId,
    phone: input.phone,
    customer_name: input.customerName,
    order_number: input.orderNumber,
    note: input.note,
    stage: input.stage,
    status: "open",
    created_by: input.createdBy,
  };
}
