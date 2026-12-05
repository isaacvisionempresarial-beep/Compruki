import { describe, expect, it } from "vitest";
import { appendFollowupNoteEntry, followupNotePreview, parseFollowupNotes } from "@/lib/followup-notes";

describe("followup notes", () => {
  it("envuelve texto legado como una sola nota", () => {
    expect(parseFollowupNotes("Pendiente de cédula")).toHaveLength(1);
    expect(followupNotePreview("Pendiente de cédula")).toBe("Pendiente de cédula");
  });

  it("acumula varias notas en JSON", () => {
    const first = appendFollowupNoteEntry("", "Primera nota clara", "Isaac");
    expect(first.error).toBeNull();
    const second = appendFollowupNoteEntry(first.next, "Segunda nota clara", "Cristian");
    expect(second.error).toBeNull();
    expect(parseFollowupNotes(second.next)).toHaveLength(2);
    expect(followupNotePreview(second.next)).toBe("Segunda nota clara");
  });
});
