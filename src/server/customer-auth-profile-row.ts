export function customerProfilePatchRow(patch: { displayName?: string; phone?: string; emailOrderUpdates?: boolean }) {
  const row: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (patch.displayName !== undefined) row.display_name = patch.displayName.trim().replace(/\s+/g, " ").slice(0, 80);
  if (patch.phone !== undefined) row.phone = patch.phone.replace(/\D/g, "").slice(0, 10);
  if (patch.emailOrderUpdates !== undefined) row.email_order_updates = patch.emailOrderUpdates;
  return row;
}

/** Fila completa para crear el perfil cuando el update no encontró ninguno. */
export function customerProfileInsertRow(userId: string, tenantId: string, row: Record<string, unknown>) {
  return {
    user_id: userId, tenant_id: tenantId, display_name: typeof row.display_name === "string" ? row.display_name : "", phone: typeof row.phone === "string" ? row.phone : "",
    email_order_updates: typeof row.email_order_updates === "boolean" ? row.email_order_updates : true, updated_at: new Date().toISOString(),
  };
}
