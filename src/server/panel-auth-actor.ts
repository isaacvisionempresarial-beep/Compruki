import type { User } from "@supabase/supabase-js";

export function panelActorName(user: User): string {
  const meta = user.user_metadata?.full_name ?? user.user_metadata?.name;
  if (typeof meta === "string" && meta.trim()) return meta.trim().replace(/\s+/g, " ");
  const local = user.email?.split("@")[0]?.trim();
  if (local) return local;
  return "Operador";
}

export function panelInitials(name: string): string {
  const parts = name.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0]![0]}${parts[1]![0]}`.toUpperCase();
  return name.slice(0, 2).toUpperCase() || "OP";
}