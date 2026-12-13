import { describe, expect, it } from "vitest";
import { formatCurrency, formatNumber, formatPercent, monthNames } from "./format";

describe("locale-aware formatting", () => {
  it("uses Latin digits for English", () => {
    expect(formatNumber("en", 2318)).toBe("2,318");
    expect(formatCurrency("en", 29)).toBe("$29");
  });

  it("uses Arabic-Indic digits for Arabic", () => {
    expect(formatNumber("ar", 2318)).toMatch(/[٠-٩]/);
    expect(formatNumber("ar", 2318)).not.toMatch(/[0-9]/);
  });

  it("only shows a sign when asked", () => {
    expect(formatPercent("en", 0.124)).toBe("12.4%");
    expect(formatPercent("en", 0.124, { signed: true })).toBe("+12.4%");
    expect(formatPercent("en", -0.004, { signed: true })).toBe("-0.4%");
  });

  it("returns twelve localized month names", () => {
    expect(monthNames("en")[0]).toBe("Jan");
    expect(monthNames("ar")).toHaveLength(12);
  });
});
