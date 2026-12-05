"use client";
import type { TeamMember } from "@/server/team";

export function UsersMembersPanelRowActionsPassword({
  member,
  passwordAction,
  savingPassword,
}: {
  member: TeamMember;
  passwordAction: (formData: FormData) => void;
  savingPassword: boolean;
}) {
  return (
    <form action={passwordAction} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="membershipId" value={member.membershipId} />
      <input
        name="password"
        type="text"
        required
        minLength={8}
        placeholder="Nueva clave"
        autoComplete="new-password"
        className="h-9 w-[9.5rem] rounded-[10px] border border-line bg-canvas px-2 text-sm"
      />
      <button type="submit" disabled={savingPassword} className="h-9 rounded-[10px] border border-line px-3 text-sm font-semibold hover:bg-subtle disabled:opacity-50">
        {savingPassword ? "…" : "Definir clave"}
      </button>
    </form>
  );
}