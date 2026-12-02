import { describe, expect, it } from "vitest";
import { isOpen, testRef } from "../unlocks";

describe("section unlocks", () => {
  const managed = { id: "s", testsAlwaysOpen: false, projectsAlwaysOpen: false };
  it("opens everything when the section's switch is on", () => {
    expect(isOpen({ ...managed, testsAlwaysOpen: true }, "CODING_TEST", testRef(6, 3), [])).toBe(true);
    expect(isOpen({ ...managed, projectsAlwaysOpen: true }, "PROJECT", "kit1", [])).toBe(true);
  });
  it("otherwise opens only what a teacher opened", () => {
    expect(isOpen(managed, "CODING_TEST", testRef(6, 3), ["6.2"])).toBe(false);
    expect(isOpen(managed, "CODING_TEST", testRef(6, 3), ["6.3"])).toBe(true);
    expect(isOpen({ ...managed, testsAlwaysOpen: true }, "PROJECT", "kit1", [])).toBe(false);
  });
});
