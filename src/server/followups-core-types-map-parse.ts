import { normalizeFollowupStage } from "@/lib/crm-pipeline";
import type { FollowupPriority, FollowupStatus } from "@/server/followups-core-types-shape";
export function normalizePriority(value: string | null | undefined): FollowupPriority { const raw = (value ?? "").trim().toLowerCase(); return raw === "low" || raw === "high" ? raw : "normal"; }
export const text = (value: unknown) => (typeof value === "string" ? value : "");
export const followupStatusOf = (value: unknown): FollowupStatus => { const raw = String(value ?? ""); return raw === "done" || raw === "dismissed" ? raw : "open"; };
export const followupStageOf = (value: unknown) => normalizeFollowupStage(typeof value === "string" ? value : "nuevo");
export const followupPriorityOf = (value: unknown) => normalizePriority(typeof value === "string" ? value : "normal");
