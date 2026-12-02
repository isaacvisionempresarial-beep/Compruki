export function conversationInsertRow(tenantId: string, input: { phone: string; contactName?: string; preview: string; direction: "inbound" | "outbound"; bumpUnread?: boolean }) {
  const now = new Date().toISOString();
  return {
    tenant_id: tenantId, phone: input.phone, contact_name: input.contactName?.trim() || "", status: "open", pipeline_stage: "nuevo",
    last_message_at: now, last_message_preview: input.preview.slice(0, 180), last_direction: input.direction,
    unread_count: input.bumpUnread ? 1 : 0, updated_at: now,
  };
}
