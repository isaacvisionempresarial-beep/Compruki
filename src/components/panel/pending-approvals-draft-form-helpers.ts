import type { PendingApproval } from "@/server/agent-central";

export function liveDiffs(
  preview: NonNullable<PendingApproval["preview"]>,
  title: string,
  body: string,
  cta: string,
) {
  const resolvedTitle = title.trim().slice(0, 200) || preview.fallbackTitle;
  const resolvedBody = body.trim().slice(0, 4000);
  const resolvedCta = cta.trim().slice(0, 120);
  const ctaLine = resolvedCta ? `Invitación: ${resolvedCta}` : "";
  const before = new Map(preview.diffs.map((diff) => [diff.field, diff.before]));

  const rows: Array<{ field: string; before: string; after: string }> = [];
  if (before.has("Título")) {
    rows.push(
      { field: "Título", before: before.get("Título") ?? "(vacío)", after: show(resolvedTitle) },
      {
        field: "Descripción",
        before: before.get("Descripción") ?? "(vacío)",
        after: show([resolvedBody, ctaLine].filter(Boolean).join("\n\n")),
      },
    );
  } else if (before.has("Destacados")) {
    rows.push({
      field: "Destacados",
      before: before.get("Destacados") ?? "(vacío)",
      after: show([resolvedTitle, resolvedBody, ctaLine].filter(Boolean).join("\n")),
    });
  } else if (before.has("Respuestas / WhatsApp")) {
    rows.push({
      field: "Respuestas / WhatsApp",
      before: before.get("Respuestas / WhatsApp") ?? "(vacío)",
      after: show([resolvedTitle, resolvedBody, ctaLine].filter(Boolean).join("\n\n")),
    });
  }
  return rows.map((row) => ({ ...row, changed: row.before !== row.after }));
}

function show(value: string) {
  return value.trim() || "(vacío)";
}

export function clip(text: string, max = 280) {
  return text.length > max ? `${text.slice(0, max)}…` : text;
}