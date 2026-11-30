import type { User } from "@supabase/supabase-js";
import type { PanelPermissions } from "@/lib/panel-permissions";

export type PanelRole = "owner" | "operator";

export type PanelAccess = {
  user: User;
  tenantId: string;
  tenantName: string;
  tenantSlug: string;
  /** Compat: owner si tiene users_manage + store_settings tipicos; si no operator. */
  role: PanelRole;
  roleId: string | null;
  roleKey: string;
  roleLabel: string;
  permissions: PanelPermissions;
  actorName: string;
  email: string;
  initials: string;
};

export type MembershipRow = {
  role: string;
  role_id: string | null;
  tenant_id: string;
  tenants:
    | { id: string; name: string; slug: string }
    | { id: string; name: string; slug: string }[]
    | null;
};