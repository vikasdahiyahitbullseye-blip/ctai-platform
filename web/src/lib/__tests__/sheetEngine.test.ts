import { describe, expect, it } from "vitest";
import { evaluate, rangeCells, shiftFormula, type Cell } from "../practicals/apps/sheet";

const sheet = (o: Record<string, string>) => Object.fromEntries(Object.entries(o).map(([k, raw]) => [k, { raw } as Cell]));

describe("sheet formula engine", () => {
  const s = sheet({ A1: "10", A2: "20", A3: "30", B1: "=A1*2", B2: "=SUM(A1:A3)", B3: "=AVERAGE(A1:A3)", C1: "=IF(A1>=10,\"Pass\",\"Fail\")", C2: "=A1/0", C3: "=C3+1", D1: "=COUNTIF(A1:A3,\">15\")", D2: "=MAX(A1:A3)-MIN(A1:A3)", D3: "=ROUND(10/3,2)", E1: "=FOO(1)", E2: "=(A1+A2)*2^2", E3: "=A1&\" marks\"" });
  it("evaluates arithmetic, functions and errors", () => {
    expect(evaluate(s, "B1")).toBe(20);
    expect(evaluate(s, "B2")).toBe(60);
    expect(evaluate(s, "B3")).toBe(20);
    expect(evaluate(s, "C1")).toBe("Pass");
    expect(evaluate(s, "C2")).toBe("#DIV/0!");
    expect(evaluate(s, "C3")).toBe("#CIRC!");
    expect(evaluate(s, "D1")).toBe(2);
    expect(evaluate(s, "D2")).toBe(20);
    expect(evaluate(s, "D3")).toBe(3.33);
    expect(evaluate(s, "E1")).toBe("#NAME?");
    expect(evaluate(s, "E2")).toBe(120);
    expect(evaluate(s, "E3")).toBe("10 marks");
  });
  it("shifts relative references but not absolute ones", () => {
    expect(shiftFormula("=B2*C2", 1, 0)).toBe("=B3*C3");
    expect(shiftFormula("=B2*$C$1", 2, 0)).toBe("=B4*$C$1");
    expect(shiftFormula("=SUM(B2:D2)", 1, 0)).toBe("=SUM(B3:D3)");
    expect(shiftFormula("=A$1+$A2", 1, 1)).toBe("=B$1+$A3");
    expect(shiftFormula('=IF(B2>40,"A1","B2")', 1, 0)).toBe('=IF(B3>40,"A1","B2")');
  });
  it("lists the cells in a range", () => {
    expect(rangeCells("A1:B2")).toEqual(["A1", "B1", "A2", "B2"]);
  });
});
