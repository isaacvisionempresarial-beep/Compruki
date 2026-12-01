"use client";

import { useState } from "react";
import type { SaasGuide } from "@/server/agent-saas-guide";
import { SaasGuidePanelResultBody } from "@/components/panel/saas-guide-panel-result-body";

export function SaasGuidePanelResult({ guide }: { guide: SaasGuide | null }) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  async function copySupport() {
    if (!guide?.supportNote) return;
    try {
      await navigator.clipboard.writeText(guide.supportNote);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
  }

  if (!guide) {
    return (
      <div className="elevate-1 mt-3 rounded-[14px] border border-line bg-card px-4 py-3">
        <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Vacío</p>
        <p className="mt-0.5 text-sm text-muted">Genera la guía para ver pasos según tu tienda.</p>
      </div>
    );
  }

  return <SaasGuidePanelResultBody guide={guide} copied={copied} onCopySupport={() => void copySupport()} />;
}
