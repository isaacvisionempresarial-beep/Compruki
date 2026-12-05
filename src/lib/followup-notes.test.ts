import { describe, expect, it } from "vitest";
import {
  appendFollowupNoteEntry,
  followupNotePreview,
  parseFollowupNotes,
  removeFollowupNoteEntry,
} from "@/lib/followup-notes";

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

  it("elimina una nota por id y vacía el campo si no quedan", () => {
    const first = appendFollowupNoteEntry("", "Primera nota clara", "Isaac");
    const second = appendFollowupNoteEntry(first.next, "Segunda nota clara", "Cristian");
    const notes = parseFollowupNotes(second.next);
    const removed = removeFollowupNoteEntry(second.next, notes[0]!.id);
    expect(removed.error).toBeNull();
    expect(parseFollowupNotes(removed.next)).toHaveLength(1);
    expect(followupNotePreview(removed.next)).toBe("Segunda nota clara");
    const cleared = removeFollowupNoteEntry(removed.next, parseFollowupNotes(removed.next)[0]!.id);
    expect(cleared.error).toBeNull();
    expect(cleared.next).toBe("");
    expect(parseFollowupNotes(cleared.next)).toHaveLength(0);
  });

  it("borra nota legada aunque el id no coincida si solo hay una", () => {
    const cleared = removeFollowupNoteEntry("Hola. Escribo por mi pedido P-2006", "otro-id");
    expect(cleared.error).toBeNull();
    expect(cleared.next).toBe("");
  });
});
