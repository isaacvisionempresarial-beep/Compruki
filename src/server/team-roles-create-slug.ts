export function slugifyRoleKey(label: string) {
  const base = label
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 40);
  if (base.length >= 2 && /^[a-z]/.test(base)) return base;
  return `rol_${Date.now().toString(36)}`;
}
