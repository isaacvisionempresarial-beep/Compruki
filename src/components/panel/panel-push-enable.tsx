"use client";

import { PanelPushEnableBody } from "@/components/panel/panel-push-enable-body";
import { PanelPushEnableUnsupported } from "@/components/panel/panel-push-enable-unsupported";
import { usePanelPushEnable } from "@/components/panel/panel-push-enable-state";
import type { PanelPushEnableProps } from "@/components/panel/panel-push-enable-props";

/** Activa/desactiva Web Push para el miembro del panel (este dispositivo). */
export function PanelPushEnable({ compact = false }: PanelPushEnableProps) {
  const state = usePanelPushEnable();

  if (state.status === "unsupported") return <PanelPushEnableUnsupported compact={compact} />;

  return <PanelPushEnableBody compact={compact} {...state} />;
}
