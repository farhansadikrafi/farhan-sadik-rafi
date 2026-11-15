import { describe, expect, test } from "bun:test";
import { certificates } from "./certificates";

describe("certificate integrity", () => {
  test("the supplied PDM verification ID represents one credential", () => {
    const pdm = certificates.filter((certificate) => certificate.id === "C-VWY6743LUD");
    expect(pdm).toHaveLength(1);
    expect(pdm[0]?.name).toBe("SOLIDWORKS PDM Associate");
    expect(pdm[0]?.pdf).toContain("solidworks-pdm-current.pdf");
  });

  test("each certificate has a distinct verification ID", () => {
    expect(new Set(certificates.map((certificate) => certificate.id)).size).toBe(certificates.length);
  });
});