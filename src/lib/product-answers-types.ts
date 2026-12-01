import type { SizeKind } from "@/lib/catalog";

export type AnswerableProduct = {
  description: string;
  highlights: string;
  answers: string;
  price: number;
  available: boolean;
  variants: string[];
  sizeKind?: SizeKind | null;
};

export type AnswersDisplay = {
  prose: string;
  pairs: Array<{ question: string; answer: string }>;
};