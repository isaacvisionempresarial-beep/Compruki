import type { PanelAccess } from "@/server/panel-auth-types";
import { getPilotTenantId } from "@/server/tenant";
export async function isPilotPanelMember(access: PanelAccess) { return access.tenantId === (await getPilotTenantId()); }
