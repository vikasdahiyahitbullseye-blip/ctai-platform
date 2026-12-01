import { describe, it, expect } from "vitest";
import { BADGES } from "../gamification";
import { BADGE_LOOK } from "../../components/BadgeIcon";

describe("badge looks", () => {
  it("every badge has an icon and colour, and no two share both", () => {
    expect(Object.keys(BADGES).filter((c) => !BADGE_LOOK[c])).toEqual([]);
    const pairs = Object.values(BADGE_LOOK).map((l) => `${l.icon.displayName ?? l.icon.name}|${l.color}`);
    expect(new Set(pairs).size).toBe(pairs.length);
  });
});
