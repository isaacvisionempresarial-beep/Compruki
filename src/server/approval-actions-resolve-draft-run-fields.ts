import { clipDraftField } from "@/server/approval-actions-resolve-draft-shared";

export function readResolvedDraftFields(
  formData: FormData,
  current: { title?: string | null; body?: string | null; cta?: string | null },
) {
  const title = clipDraftField(formData.get("title"), current.title, 200);
  const body = clipDraftField(formData.get("body"), current.body, 4000);
  const cta = clipDraftField(formData.get("cta"), current.cta, 120);
  const edited =
    title !== String(current.title ?? "") ||
    body !== String(current.body ?? "") ||
    cta !== String(current.cta ?? "");
  return { title, body, cta, edited };
}
