"use server";
import { redirect } from "next/navigation";
import { appendFollowupNote, removeFollowupNote } from "@/server/followups-mutate-notes";
import { clientesRedirect, requireCrmAccess } from "@/server/followup-actions-shared";

export async function appendFollowupNoteAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");
  const id = String(formData.get("id") ?? "").trim();
  const text = String(formData.get("noteText") ?? "");
  const result = await appendFollowupNote({ id, text, createdBy: access.actorName });
  if (result.error) redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  redirect(clientesRedirect({ nota: "1" }, formData));
}

export async function removeFollowupNoteAction(formData: FormData) {
  const access = await requireCrmAccess();
  if (!access) redirect("/ingresar?error=sin-acceso");
  const id = String(formData.get("id") ?? "").trim();
  const noteId = String(formData.get("noteId") ?? "").trim();
  const result = await removeFollowupNote({ id, noteId });
  if (result.error) redirect(clientesRedirect({ error: result.error.slice(0, 200) }, formData));
  redirect(clientesRedirect({ nota: "1" }, formData));
}
