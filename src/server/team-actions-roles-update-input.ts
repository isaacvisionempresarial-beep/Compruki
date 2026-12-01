import { parsePermissionsForm, type updateTeamRole } from "@/server/team";

/** Lee el formulario de edición de rol: id y cambios (resto de argumentos de `updateTeamRole`). */
export function readRoleUpdateArgs(formData: FormData): [roleId: string, patch: Parameters<typeof updateTeamRole>[2]] {
  const activeRaw = String(formData.get("active") || "");
  return [String(formData.get("roleId") || ""), {
    label: String(formData.get("label") || undefined) || undefined, description: String(formData.get("description") || ""), permissions: parsePermissionsForm(formData),
    ...(activeRaw === "true" || activeRaw === "false" ? { active: activeRaw === "true" } : {}),
  }];
}
