import { describe, expect, it } from "vitest";
import { formatBusinessPhoneLabel, normalizeWaPhone } from "@/server/whatsapp/connection";

describe("formatBusinessPhoneLabel", () => {
  it("formatea 10 dígitos colombianos", () => {
    expect(formatBusinessPhoneLabel("3011234236")).toBe("301 123 4236");
  });

  it("acepta prefijo 57 y +", () => {
    expect(formatBusinessPhoneLabel("+57 301 123 4236")).toBe("301 123 4236");
    expect(formatBusinessPhoneLabel("573011234236")).toBe("301 123 4236");
  });

  it("deja el raw si no es móvil CO", () => {
    expect(formatBusinessPhoneLabel("WhatsApp Business")).toBe("WhatsApp Business");
  });
});

describe("normalizeWaPhone", () => {
  it("antepone 57 a celulares de 10 dígitos", () => {
    expect(normalizeWaPhone("3011234236")).toBe("573011234236");
  });
});
