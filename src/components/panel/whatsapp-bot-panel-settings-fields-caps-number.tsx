"use client";

import { cx } from "@/lib/cx";
import { botPanelCtrl, botPanelLabelCap } from "@/components/panel/whatsapp-bot-panel-styles";

export function WhatsAppBotPanelCapsNumber({
  label,
  name,
  min,
  max,
  defaultValue,
}: {
  label: string;
  name: string;
  min: number;
  max: number;
  defaultValue: number;
}) {
  return (
    <label className="block">
      <span className={botPanelLabelCap}>{label}</span>
      <input
        name={name}
        type="number"
        min={min}
        max={max}
        defaultValue={defaultValue}
        className={cx(botPanelCtrl, "mt-0.5")}
      />
    </label>
  );
}
