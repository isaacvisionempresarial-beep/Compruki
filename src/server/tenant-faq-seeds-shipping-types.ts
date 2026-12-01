import { type FaqCategory } from "@/server/tenant-faq-types";

export type FaqSeedEntry = {
  category: FaqCategory;
  question: string;
  answer: string;
  keywords: string;
  sortOrder: number;
};
