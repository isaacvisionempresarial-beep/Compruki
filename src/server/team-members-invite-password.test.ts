import { describe, expect, it } from "vitest";
import { generateTempPassword, normalizeInvitePassword } from "@/server/team-members-invite-password";

describe("team invite password", () => {
  it("rechaza claves cortas", () => {
    expect(() => normalizeInvitePassword("abc")).toThrow(/8/);
  });
  it("acepta claves validas", () => {
    expect(normalizeInvitePassword("  Compruki1  ")).toBe("Compruki1");
  });
  it("genera temporal de longitud fija", () => {
    expect(generateTempPassword(12)).toHaveLength(12);
  });
});