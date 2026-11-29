import { describe, expect, it } from "vitest";
import {
  buildCrmContacts,
  compareOpenFollowupsByUrgency,
  indexOpenFollowupChipsByPhone,
  missingCrmPhonesNotInList,
  normalizeCrmPhone,
  openFollowupChipForPhone,
  openFollowupChipsForPhone,
  phonesMatchLast10,
  recentOrdersForPhone,
  shouldInheritConversationAssignee,
  shouldInheritConversationStage,
  shouldMirrorFollowupAssigneeToConversation,
  shouldMirrorFollowupStageToConversation,
  type PhoneFollowupChip,
} from "@/lib/crm-contacts";
import type { StoreOrder } from "@/lib/store-order";

function order(partial: Partial<StoreOrder> & Pick<StoreOrder, "number" | "phone" | "createdAt">): StoreOrder {
  return {
    id: partial.id ?? partial.number,
    number: partial.number,
    idempotencyKey: "k",
    viewToken: "t",
    status: partial.status ?? "confirmado",
    collected: false,
    createdAt: partial.createdAt,
    customerName: partial.customerName ?? "Ana",
    phone: partial.phone,
    city: partial.city ?? "Bogotá",
    address: "Calle 1",
    reference: "",
    lines: [],
    total: partial.total ?? 50_000,
    payment: "contra_entrega",
    history: [],
  } as StoreOrder;
}

describe("normalizeCrmPhone", () => {
  it("deja 10 dígitos", () => {
    expect(normalizeCrmPhone("+57 300 123 4567")).toBe("3001234567");
  });
});

describe("phonesMatchLast10", () => {
  it("iguala el wa_id 57… con el celular de 10 dígitos del pedido", () => {
    expect(phonesMatchLast10("573001234567", "3001234567")).toBe(true);
    expect(phonesMatchLast10("+57 300 123 4567", "300-123-4567")).toBe(true);
    expect(phonesMatchLast10("573001234567", "3001234568")).toBe(false);
  });

  it("no trata un fragmento corto como el celular completo", () => {
    expect(phonesMatchLast10("300", "3001234567")).toBe(false);
    expect(phonesMatchLast10("", "3001234567")).toBe(false);
    expect(phonesMatchLast10("573001234567", "")).toBe(false);
  });
});

describe("recentOrdersForPhone", () => {
  it("devuelve hasta 3 pedidos del mismo celular y cuenta el resto", () => {
    const rows = [1, 2, 3, 4].map((n) =>
      order({
        number: `P-100${n}`,
        phone: n === 4 ? "3010000000" : "3001234567",
        createdAt: `2026-0${n}-01T10:00:00.000Z`,
        status: "confirmado",
        total: 50_000,
      }),
    );
    rows.push(
      order({
        number: "P-2001",
        phone: "573001234567",
        createdAt: "2026-05-01T10:00:00.000Z",
        status: "en_transporte",
        total: 80_000,
      }),
    );
    const result = recentOrdersForPhone(rows, "573001234567");
    expect(result.shown.map((item) => item.number)).toEqual(["P-2001", "P-1003", "P-1002"]);
    expect(result.shown[0]).toMatchObject({ statusLabel: "En transporte", totalLabel: "$80.000" });
    expect(result.extra).toBe(1);
    expect(recentOrdersForPhone(rows, "3010000000").shown).toHaveLength(1);
    expect(recentOrdersForPhone(rows, "3010000000").extra).toBe(0);
  });
});

describe("openFollowupChipForPhone", () => {
  it("prioriza vencido y alta, y cuenta abiertos del celular", () => {
    const chip = openFollowupChipForPhone(
      [
        {
          id: "f1",
          phone: "3001234567",
          note: "Llamar mañana",
          stage: "espera",
          dueAt: "2026-12-01",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-01T10:00:00.000Z",
        },
        {
          id: "f2",
          phone: "573001234567",
          note: "Cliente molesto por demora del envío a Medellín y pide novedad urgente del pedido",
          stage: "postventa",
          dueAt: "2026-11-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
        {
          id: "f3",
          phone: "3019998877",
          note: "Otro",
          stage: "nuevo",
          dueAt: "2026-10-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
      ],
      "573001234567",
      "2026-11-28",
    );
    expect(chip).toMatchObject({
      id: "f2",
      stage: "postventa",
      stageLabel: "Postventa",
      dueAt: "2026-11-01",
      dueLabel: "vencido",
      priority: "high",
      assignedTo: "",
      orderNumber: "",
      overdue: true,
      dueToday: false,
      high: true,
      openCount: 2,
    });
    expect(chip?.note).toContain("Cliente molesto");
    expect(chip?.note.length).toBeGreaterThan(40);
  });

  it("marca dueToday y orderNumber", () => {
    const chip = openFollowupChipForPhone(
      [
        {
          id: "f-hoy",
          phone: "3001234567",
          note: "Llamar hoy",
          stage: "contactar",
          dueAt: "2026-11-28",
          priority: "normal",
          assignedTo: "u1",
          orderNumber: "P-9001",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
      ],
      "3001234567",
      "2026-11-28",
    );
    expect(chip).toMatchObject({
      id: "f-hoy",
      dueToday: true,
      dueLabel: "hoy",
      orderNumber: "P-9001",
      overdue: false,
    });
  });

  it("lista todos los abiertos del celular en orden de urgencia", () => {
    const chips = openFollowupChipsForPhone(
      [
        {
          id: "f1",
          phone: "3001234567",
          note: "Normal",
          stage: "espera",
          dueAt: "2026-12-01",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-01T10:00:00.000Z",
        },
        {
          id: "f2",
          phone: "573001234567",
          note: "Urgente",
          stage: "postventa",
          dueAt: "2026-11-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
        {
          id: "f3",
          phone: "3001234567",
          note: "Cerrado",
          stage: "nuevo",
          dueAt: "2026-10-01",
          priority: "high",
          status: "done",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
      ],
      "573001234567",
      "2026-11-28",
    );
    expect(chips.map((item) => item.id)).toEqual(["f2", "f1"]);
    expect(chips[0]?.openCount).toBe(2);
    expect(chips[1]?.openCount).toBe(2);
  });
});

describe("indexOpenFollowupChipsByPhone", () => {
  it("indexa por últimos 10 dígitos el seguimiento más urgente", () => {
    const map = indexOpenFollowupChipsByPhone(
      [
        {
          id: "f1",
          phone: "3001234567",
          note: "Normal",
          stage: "espera",
          dueAt: "2026-12-01",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-01T10:00:00.000Z",
        },
        {
          id: "f2",
          phone: "573001234567",
          note: "Urgente",
          stage: "postventa",
          dueAt: "2026-11-01",
          priority: "high",
          status: "open",
          createdAt: "2026-11-20T10:00:00.000Z",
        },
        {
          id: "f3",
          phone: "3019998877",
          note: "Otro",
          stage: "nuevo",
          dueAt: "2026-12-05",
          priority: "normal",
          status: "open",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
        {
          id: "f4",
          phone: "3011112233",
          note: "Cerrado",
          stage: "nuevo",
          dueAt: "2026-10-01",
          priority: "high",
          status: "done",
          createdAt: "2026-11-21T10:00:00.000Z",
        },
      ],
      "2026-11-28",
    );
    expect(Object.keys(map).sort()).toEqual(["3001234567", "3019998877"]);
    expect(map["3001234567"]).toMatchObject({ id: "f2", overdue: true, high: true });
    expect(map["3019998877"]).toMatchObject({ id: "f3", overdue: false });
  });
});

describe("compareOpenFollowupsByUrgency", () => {
  it("prioriza vencido, luego hoy, luego alta", () => {
    const today = "2026-11-29";
    const row = (
      partial: Partial<{ dueAt: string | null; priority: string; createdAt: string }>,
    ) => ({
      dueAt: partial.dueAt ?? null,
      priority: partial.priority ?? "normal",
      createdAt: partial.createdAt ?? "2026-11-01T00:00:00.000Z",
    });
    const overdue = row({ dueAt: "2026-11-01", priority: "normal" });
    const dueToday = row({ dueAt: today, priority: "normal" });
    const high = row({ dueAt: "2026-12-10", priority: "high" });
    const later = row({ dueAt: "2026-12-20", priority: "normal" });
    const ranked = [later, high, dueToday, overdue].sort((a, b) =>
      compareOpenFollowupsByUrgency(a, b, today),
    );
    expect(ranked.map((item) => item.dueAt)).toEqual([
      "2026-11-01",
      today,
      "2026-12-10",
      "2026-12-20",
    ]);
  });
});

describe("shouldInheritConversationAssignee", () => {
  it("mueve libres y del dueño anterior, no de otro compañero", () => {
    expect(shouldInheritConversationAssignee("", "user-a")).toBe(true);
    expect(shouldInheritConversationAssignee("user-a", "user-a")).toBe(true);
    expect(shouldInheritConversationAssignee("user-b", "user-a")).toBe(false);
    expect(shouldInheritConversationAssignee("user-b", "")).toBe(false);
  });
});

describe("shouldInheritConversationStage", () => {
  it("solo mueve seguimientos que espejaban la etapa anterior del chat", () => {
    expect(shouldInheritConversationStage("contactar", "contactar")).toBe(true);
    expect(shouldInheritConversationStage("espera", "contactar")).toBe(false);
    expect(shouldInheritConversationStage("", "nuevo")).toBe(true);
  });
});

describe("shouldMirrorFollowup*ToConversation", () => {
  it("no roba chat ajeno ni etapa divergida", () => {
    expect(shouldMirrorFollowupAssigneeToConversation("", "user-a")).toBe(true);
    expect(shouldMirrorFollowupAssigneeToConversation("user-a", "user-a")).toBe(true);
    expect(shouldMirrorFollowupAssigneeToConversation("user-b", "user-a")).toBe(false);
    expect(shouldMirrorFollowupStageToConversation("contactar", "contactar")).toBe(true);
    expect(shouldMirrorFollowupStageToConversation("espera", "contactar")).toBe(false);
  });
});

describe("missingCrmPhonesNotInList", () => {
  it("prioriza vencidos y omite celulares ya presentes", () => {
    const chip = (partial: Partial<PhoneFollowupChip> & Pick<PhoneFollowupChip, "id">): PhoneFollowupChip => ({
      id: partial.id,
      note: partial.note ?? "",
      stage: partial.stage ?? "nuevo",
      stageLabel: partial.stageLabel ?? "Lead",
      dueAt: partial.dueAt ?? null,
      dueLabel: partial.dueLabel ?? "",
      priority: partial.priority ?? "normal",
      assignedTo: partial.assignedTo ?? "",
      orderNumber: partial.orderNumber ?? "",
      overdue: Boolean(partial.overdue),
      dueToday: Boolean(partial.dueToday),
      high: Boolean(partial.high),
      openCount: partial.openCount ?? 1,
    });
    const missing = missingCrmPhonesNotInList(
      {
        "3001112233": chip({ id: "a", dueToday: true, dueAt: "2026-11-29", dueLabel: "hoy" }),
        "3004445566": chip({ id: "b", overdue: true, dueAt: "2026-11-01", dueLabel: "vencido" }),
        "3007778899": chip({ id: "c", high: true, dueAt: "2026-12-01", dueLabel: "12/01" }),
        "3000000001": chip({ id: "d", dueAt: null }),
      },
      ["573001112233", "3019998877"],
      3,
    );
    expect(missing).toEqual(["3004445566", "3007778899", "3000000001"]);
  });
});

describe("buildCrmContacts", () => {
  it("agrupa por teléfono y cuenta seguimientos", () => {
    const contacts = buildCrmContacts(
      [
        order({ number: "PED-1", phone: "3001234567", createdAt: "2026-01-01T10:00:00.000Z", customerName: "Ana" }),
        order({
          number: "PED-2",
          phone: "57 300 123 4567",
          createdAt: "2026-02-01T10:00:00.000Z",
          customerName: "Ana Ríos",
          status: "incidencia",
        }),
        order({ number: "PED-3", phone: "3019998877", createdAt: "2026-01-15T10:00:00.000Z" }),
      ],
      { "3001234567": 2 },
    );
    expect(contacts).toHaveLength(2);
    expect(contacts[0]?.phone).toBe("3001234567");
    expect(contacts[0]?.orderCount).toBe(2);
    expect(contacts[0]?.latestOrderNumber).toBe("PED-2");
    expect(contacts[0]?.openFollowups).toBe(2);
    expect(contacts[0]?.customerName).toBe("Ana Ríos");
  });
});
