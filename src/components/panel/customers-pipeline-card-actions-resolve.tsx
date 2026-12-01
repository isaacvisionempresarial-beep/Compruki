import type { ReactNode } from "react";
import {
  crmBtn as btn,
  crmBtnPrimary as btnPrimary,
} from "@/components/panel/customers-screen-shared";
import { resolveFollowupAction } from "@/server/followup-actions";

export function PipelineCardResolveForms({
  id,
  boardFilterField,
}: {
  id: string;
  boardFilterField: ReactNode;
}) {
  return (
    <>
      <form action={resolveFollowupAction}>
        {boardFilterField}
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value="done" />
        <button type="submit" className={btnPrimary}>
          Hecho
        </button>
      </form>
      <form action={resolveFollowupAction}>
        {boardFilterField}
        <input type="hidden" name="id" value={id} />
        <input type="hidden" name="status" value="dismissed" />
        <button type="submit" className={btn} aria-label="Descartar">
          ×
        </button>
      </form>
    </>
  );
}
