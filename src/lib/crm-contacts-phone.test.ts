import { describe, expect, it } from "vitest";
import { normalizeCrmPhone, phonesMatchLast10 } from "@/lib/crm-contacts";

describe("normalizeCrmPhone", () => {
  it("deja 10 dígitos", () => expect(normalizeCrmPhone("+57 300 123 4567")).toBe("3001234567"));
});

describe("phonesMatchLast10", () => {
  it("iguala el wa_id 57… con el celular de 10 dígitos del pedido", () => {
    expect(phonesMatchLast10("573001234567", "3001234567")).toBe(true);
    expect(phonesMatchLast10("+57 300 123 4567", "300-123-4567")).toBe(true);
    expect(phonesMatchLast10("573001234567", "3001234568")).toBe(false);
  });

  it("no trata un fragmento corto como el celular completo", () => {
    expect([phonesMatchLast10("300", "3001234567"), phonesMatchLast10("", "3001234567"), phonesMatchLast10("573001234567", "")]).toEqual([false, false, false]);
  });
});
