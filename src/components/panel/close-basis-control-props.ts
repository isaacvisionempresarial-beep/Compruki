import type { CloseBasis } from "@/lib/store-order";

export const CLOSE_BASIS_OPTIONS: Array<{ id: CloseBasis; label: string }> = [
  { id: "creados", label: "Creados" },
  { id: "movidos", label: "Movidos" },
];

export type CloseBasisControlProps = {
  basis: CloseBasis;
  onChange: (basis: CloseBasis) => void;
  name: string;
  wide?: boolean;
};