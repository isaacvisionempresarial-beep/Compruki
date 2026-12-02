"use client";

import { ContentCreatorPanelContent } from "@/components/panel/content-creator-panel-content";
import { ContentCreatorPanelHeader } from "@/components/panel/content-creator-panel-header";
import type { ContentCreatorPanelProps } from "@/components/panel/content-creator-panel-props";

export function ContentCreatorPanel({ enabled = true, canTurnOn = false, ...rest }: ContentCreatorPanelProps) {
  return (
    <section className="mt-6" aria-labelledby="creador">
      <ContentCreatorPanelHeader canTurnOn={canTurnOn} enabled={enabled} />
      <ContentCreatorPanelContent {...rest} enabled={enabled} />
    </section>
  );
}
