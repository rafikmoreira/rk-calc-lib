import { describe, expect, test } from "vitest";
import { CalcLib } from "./calc-lib";

describe("CalcLib", () => {
  test("add", () => {
    expect(CalcLib.add(1, 2)).toBe(3);
  });

  test("sub", () => {
    expect(CalcLib.sub(1, 2)).toBe(-1);
  });

  test("mul", () => {
    expect(CalcLib.mul(1, 2)).toBe(2);
  });

  test("div", () => {
    expect(CalcLib.div(1, 2)).toBe(0.5);
  });
});
