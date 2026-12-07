import { describe, expect, it } from "vitest";
import { cssColour, tagProblems } from "../practicals/apps/html";

describe("html editor helpers", () => {
  it("finds unclosed and mismatched tags", () => {
    expect(tagProblems("<h1>Hi</h1><p>Text</p>")).toEqual([]);
    expect(tagProblems("<b>bold<i>both</b></i>")).toHaveLength(2);
    expect(tagProblems("<h1>Title\n<p>x</p>")[0]).toMatch(/<h1> on line 1/);
    expect(tagProblems("<style>p{color:red}</style><br><img src=a.png>")).toEqual([]);
  });
  it("names colours", () => {
    expect(cssColour("rgb(0, 0, 255)")).toBe("blue");
    expect(cssColour("rgba(0, 0, 0, 0)")).toBe("none");
    expect(cssColour("rgb(1, 2, 3)")).toBe("1,2,3");
  });
});

import { passes, runQuery, coerce } from "../practicals/apps/db";
describe("database helpers", () => {
  const rows = [{ Name: "Aarav", Marks: 72 }, { Name: "Meera", Marks: 95 }, { Name: "Kabir", Marks: 38 }];
  it("filters, sorts and picks fields", () => {
    expect(runQuery(rows, { fields: ["Name"], criteria: [{ field: "Marks", op: ">=", value: "60" }], sort: { field: "Marks", desc: true } })).toEqual([{ Name: "Meera" }, { Name: "Aarav" }]);
    expect(passes("Aarav", { field: "Name", op: "like", value: "A*" })).toBe(true);
    expect(passes("Meera", { field: "Name", op: "like", value: "A*" })).toBe(false);
    expect(coerce("Number", "abc")).toBeNull();
    expect(coerce("Currency", "₹1,250")).toBe(1250);
  });
});
