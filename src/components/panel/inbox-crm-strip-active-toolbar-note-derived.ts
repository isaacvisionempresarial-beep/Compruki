import { followupNotePreview } from "@/lib/followup-notes";

export function inboxCrmStripActiveToolbarNoteDefault(note: string): string {
  const preview = followupNotePreview(note);
  if (!preview) return "";
  if (/^(seguimiento whatsapp|mensaje entrante por whatsapp|hola|hols)[\s!.?]*$/i.test(preview)) return "";
  return "";
}
