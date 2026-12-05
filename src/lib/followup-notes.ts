export type FollowupNoteEntry = { id: string; text: string; at: string; by: string };

function isEntry(value: unknown): value is FollowupNoteEntry {
  if (!value || typeof value !== "object") return false;
  const row = value as Record<string, unknown>;
  return typeof row.id === "string" && typeof row.text === "string";
}

/** Lee una o varias notas desde el campo note (texto plano o JSON). */
export function parseFollowupNotes(raw: string | null | undefined): FollowupNoteEntry[] {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return [];
  if (trimmed.startsWith("[")) {
    try {
      const parsed = JSON.parse(trimmed) as unknown;
      if (Array.isArray(parsed)) {
        return parsed.filter(isEntry).map((entry) => ({
          id: entry.id,
          text: entry.text.trim().slice(0, 400),
          at: typeof entry.at === "string" ? entry.at : "",
          by: typeof entry.by === "string" ? entry.by : "",
        })).filter((entry) => entry.text.length > 0);
      }
    } catch {
      /* texto plano */
    }
  }
  return [{ id: "legacy", text: trimmed.slice(0, 400), at: "", by: "" }];
}

export function serializeFollowupNotes(notes: FollowupNoteEntry[]): string {
  const clean = notes
    .map((entry) => ({
      id: entry.id || `n_${Math.random().toString(36).slice(2, 10)}`,
      text: entry.text.trim().replace(/\s+/g, " ").slice(0, 400),
      at: entry.at || new Date().toISOString(),
      by: (entry.by || "").trim().slice(0, 80),
    }))
    .filter((entry) => entry.text.length >= 1)
    .slice(-40);
  return JSON.stringify(clean);
}

export function followupNotesCount(raw: string | null | undefined): number {
  return parseFollowupNotes(raw).length;
}

/** Texto corto para listados (última nota). */
export function followupNotePreview(raw: string | null | undefined): string {
  const notes = parseFollowupNotes(raw);
  return notes.length ? notes[notes.length - 1]!.text : "";
}

export function appendFollowupNoteEntry(
  raw: string | null | undefined,
  text: string,
  createdBy: string,
): { error: string | null; next: string; count: number } {
  const cleaned = text.trim().replace(/\s+/g, " ").slice(0, 400);
  if (cleaned.length < 2) return { error: "Escribe una nota un poco más clara.", next: raw ?? "", count: parseFollowupNotes(raw).length };
  const greetingOnly = /^(hola|hols|buenas|buen[oa]s?\s+d[ií]as?|hey|hi|ok|listo|si|sí)[\s!.?]*$/i.test(cleaned);
  if (greetingOnly) return { error: "La nota necesita más detalle.", next: raw ?? "", count: parseFollowupNotes(raw).length };
  const notes = parseFollowupNotes(raw);
  notes.push({
    id: `n_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`,
    text: cleaned,
    at: new Date().toISOString(),
    by: createdBy.trim().slice(0, 80),
  });
  const next = serializeFollowupNotes(notes);
  return { error: null, next, count: notes.length };
}

export function removeFollowupNoteEntry(
  raw: string | null | undefined,
  noteId: string,
): { error: string | null; next: string; count: number } {
  const id = noteId.trim();
  if (!id) return { error: "Falta la nota.", next: raw ?? "", count: parseFollowupNotes(raw).length };
  const notes = parseFollowupNotes(raw);
  let nextNotes = notes.filter((entry) => entry.id !== id);
  // Texto legado o id desfasado: si solo hay una nota, bórrala igual.
  if (nextNotes.length === notes.length && notes.length === 1) {
    nextNotes = [];
  }
  if (nextNotes.length === notes.length) {
    return { error: "No encontré esa nota.", next: raw ?? "", count: notes.length };
  }
  const next = nextNotes.length === 0 ? "" : serializeFollowupNotes(nextNotes);
  return { error: null, next, count: nextNotes.length };
}
