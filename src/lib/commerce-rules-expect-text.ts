import { expect } from "vitest";
export type TextCheck = [text: string, has: string[], lacks?: string[]];
/** Afirma que el texto trae todas las frases de `has` y ninguna de `lacks`. */
export function expectText(text: string, has: string[], lacks: string[] = []) {
  for (const part of has) expect(text).toContain(part);
  for (const part of lacks) expect(text).not.toContain(part);
}
export function expectAll(checks: TextCheck[]) { for (const [text, has, lacks] of checks) expectText(text, has, lacks); }
