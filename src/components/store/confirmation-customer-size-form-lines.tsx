"use client";

import { type CustomerOrder } from "@/lib/store-order";
import { type CustomerImages, type CustomerSizeChoice } from "@/components/store/confirmation-shared";
import { CustomerSizeFormLine } from "@/components/store/confirmation-customer-size-line";

type Props = {
  order: CustomerOrder; images: CustomerImages[]; choices: Array<CustomerSizeChoice | null>;
  picked: string[]; onPick: (index: number, value: string) => void;
};

export function CustomerSizeFormLines({ order, images, choices, picked, onPick }: Props) {
  return (
    <ul className="mt-2 space-y-2">
      {order.lines.map((line, index) => (
        <CustomerSizeFormLine
          key={`${line.sku}:${line.variant ?? ""}:${index}`} line={line} index={index} choice={choices[index] ?? null}
          images={images} picked={picked[index] ?? ""} onPick={(value) => onPick(index, value)}
        />
      ))}
    </ul>
  );
}
