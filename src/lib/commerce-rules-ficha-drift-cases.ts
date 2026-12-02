import { fichaDrift, fichaDriftNote } from "@/lib/store-order";
import { fichaAsideNotes, guide, money } from "@/lib/commerce-rules-ficha-drift-aside";

export function fichaDriftCaseNotes() {
  const stored = [{ number: "P-2040", ...money }];
  const [fichaPrice, fichaCost] = [guide({ price: 90_000 }), guide({ cost: 50_000 })].map((patched) => fichaDrift(stored, patched));
  return {
    ...fichaAsideNotes(), fichaPrice, fichaCost,
    sameNote: fichaDriftNote(fichaDrift(stored, guide()), 80_000), priceNote: fichaDriftNote(fichaPrice, 90_000), costNote: fichaDriftNote(fichaCost, 80_000),
    shippingNote: fichaDriftNote(fichaDrift(stored, guide({ shipping: 9_000 })), 80_000),
    mixedNote: fichaDriftNote(fichaDrift([...stored, { number: "P-2044", ...money, unitCost: 30_000 }], guide({ cost: 50_000 })), 80_000),
  };
}
