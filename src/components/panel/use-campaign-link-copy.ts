"use client";

import { useState } from "react";

export function useCampaignLinkCopy(path: string) {
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);

  function copy() {
    const url = `${window.location.origin}${path}`;
    const area = document.createElement("textarea");
    area.value = url;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.top = "0";
    area.style.left = "0";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.focus();
    area.select();
    let copiedByCommand = false;
    try {
      copiedByCommand = document.execCommand("copy");
    } catch {
      copiedByCommand = false;
    }
    area.remove();
    if (copiedByCommand) {
      setCopied("ok");
      return;
    }
    void navigator.clipboard.writeText(url).then(
      () => setCopied("ok"),
      () => setCopied("fail"),
    );
  }

  return { copied, copy };
}