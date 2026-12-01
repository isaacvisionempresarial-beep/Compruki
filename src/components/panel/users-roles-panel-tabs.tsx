"use client";

import type { TeamRole } from "@/server/team";

export function UsersRolesPanelTabs({
  roles,
  selectedRole,
  onSelect,
}: {
  roles: TeamRole[];
  selectedRole: TeamRole | null;
  onSelect: (roleId: string) => void;
}) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {roles.map((role) => (
        <button
          key={role.id}
          type="button"
          onClick={() => onSelect(role.id)}
          className={`rounded-[10px] border px-3 py-1.5 text-sm font-semibold ${
            selectedRole?.id === role.id
              ? "border-accent bg-accent-tint text-ink"
              : "border-line bg-canvas text-muted hover:text-ink"
          }`}
        >
          {role.label}
          {!role.active ? " (off)" : ""}
        </button>
      ))}
    </div>
  );
}