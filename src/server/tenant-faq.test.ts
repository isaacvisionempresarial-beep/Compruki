import { describe, expect, it } from "vitest";
import { matchTenantFaq, type TenantFaqEntry } from "@/server/tenant-faq";

function entry(partial: Partial<TenantFaqEntry> & Pick<TenantFaqEntry, "id" | "answer">): TenantFaqEntry {
  return {
    category: "pedidos",
    question: "Estado del pedido",
    keywords: "pedido,estado,seguimiento",
    enabled: true,
    sortOrder: 10,
    updatedAt: "",
    ...partial,
  };
}

describe("matchTenantFaq", () => {
  const rows = [
    entry({ id: "1", answer: "Te confirmo el estado.", keywords: "pedido,estado" }),
    entry({ id: "2", category: "pagos", question: "Cómo pago", answer: "Contra entrega.", keywords: "pago,contraentrega" }),
  ];

  it("elige FAQ por keywords", () => {
    expect(matchTenantFaq(rows, "Quiero el estado de mi pedido")?.id).toBe("1");
    expect(matchTenantFaq(rows, "¿Aceptan contraentrega?")?.id).toBe("2");
  });

  it("ignora deshabilitadas y textos sin match", () => {
    expect(matchTenantFaq([{ ...rows[0]!, enabled: false }], "estado pedido")).toBeNull();
    expect(matchTenantFaq(rows, "asdf qwerty")).toBeNull();
  });
});
