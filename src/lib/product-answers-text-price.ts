import { PRODUCT_ANSWER_STOP, words } from "@/lib/product-answers-text-stop";

export function isPrice(question: string) {
  if (/\b(precio|cuesta|cuestan|vale|valen)\b/.test(question)) return true;
  return /\bcuanto\b/.test(question) && !/\b(mide|pesa|dura|tarda|incluye|trae|demora)\b/.test(question);
}

export function isBarePrice(question: string) {
  const rest = words(question).filter((word) => !PRODUCT_ANSWER_STOP.has(word) && word.length >= 4 && !/^(precio|cuesta|cuestan|vale|valen|cuanto)$/.test(word));
  return isPrice(question) && rest.length === 0;
}
