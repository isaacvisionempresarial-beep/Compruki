export function inboxCrmStripActiveToolbarNoteDefault(note: string): string {
  return /^(seguimiento whatsapp|mensaje entrante por whatsapp|hola|hols)[\s!.?]*$/i.test(note.trim()) ? "" : note;
}