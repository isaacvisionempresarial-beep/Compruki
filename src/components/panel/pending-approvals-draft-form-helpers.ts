import type { PendingApproval } from "@/server/agent-central";

export function liveDiffs(preview: NonNullable<PendingApproval["preview"]>, title: string, body: string, cta: string) {
  const resolvedTitle = title.trim().slice(0, 200) || preview.fallbackTitle;
  const resolvedBody = body.trim().slice(0, 4000); const resolvedCta = cta.trim().slice(0, 120);
  const ctaLine = resolvedCta ? `Invitación: ${resolvedCta}` : "";
  const before = new Map(preview.diffs.map((diff) => [diff.field, diff.before]));
  const row = (field: string, after: string) => ({ field, before: before.get(field) ?? "(vacío)", after: show(after) });
  const join = (parts: string[], separator: string) => parts.filter(Boolean).join(separator);
  const rows = before.has("Título") ? [row("Título", resolvedTitle), row("Descripción", join([resolvedBody, ctaLine], "\n\n"))]
    : before.has("Destacados") ? [row("Destacados", join([resolvedTitle, resolvedBody, ctaLine], "\n"))]
    : before.has("Respuestas / WhatsApp") ? [row("Respuestas / WhatsApp", join([resolvedTitle, resolvedBody, ctaLine], "\n\n"))] : [];
  return rows.map((entry) => ({ ...entry, changed: entry.before !== entry.after }));
}

function show(value: string) { return value.trim() || "(vacío)"; }

export function clip(text: string, max = 280) { return text.length > max ? `${text.slice(0, max)}…` : text; }
