export function memberRolePicker<T extends { id: string; key: string }>(roles: T[]) {
  const byId = new Map(roles.map((role) => [role.id, role])), byKey = new Map(roles.map((role) => [role.key, role]));
  return (row: Record<string, unknown>): T | null => (row.role_id ? byId.get(String(row.role_id)) : null) || byKey.get(row.role === "owner" ? "owner" : "operator") || null;
}
