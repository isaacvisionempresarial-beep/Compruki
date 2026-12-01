"use client";

import { LinesFormItem } from "@/components/panel/order-panel-lines-form-item";
import type { LinesFormItemProps } from "@/components/panel/order-panel-lines-form-item-props";

export function LinesFormList(props: Omit<LinesFormItemProps, "line" | "index">) {
  return (
    <>
      <p className="text-[10px] font-bold tracking-[0.08em] text-muted uppercase">Líneas</p>
      <p className="mt-0.5 text-sm font-semibold">Productos del pedido</p>
      <ul className="mt-2 grid gap-3">
        {props.lines.map((line, index) => (
          <LinesFormItem key={`${line.sku}:${line.sourceVariant}:${index}`} {...props} line={line} index={index} />
        ))}
      </ul>
    </>
  );
}
