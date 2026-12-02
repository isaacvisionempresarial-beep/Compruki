import type { TeamMember, TeamRole } from "@/server/team"; export type TeamActionState = { error: string | null; ok: string | null; members: TeamMember[]; roles: TeamRole[]; at?: number; };
