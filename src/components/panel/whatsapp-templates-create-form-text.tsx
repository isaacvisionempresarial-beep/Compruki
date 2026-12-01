"use client";

import { area, labelCap } from "@/components/panel/whatsapp-screen-shared";

export function WhatsAppTemplatesCreateText({
  draftBody,
  setDraftBody,
}: {
  draftBody: string;
  setDraftBody: (value: string) => void;
}) {
  return (
    <label className="grid gap-0.5">
      <span className={labelCap}>Texto</span>
      <textarea
        name="body"
        required
        rows={2}
        value={draftBody}
        onChange={(event) => setDraftBody(event.target.value)}
        className={area}
      />
      <span className="text-[10px] text-muted">Variables {"{{1}}"}… no al inicio ni al final.</span>
    </label>
  );
}
