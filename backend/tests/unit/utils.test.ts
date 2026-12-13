import { describe, expect, it } from "vitest";
import { escapeRegex } from "../../src/utils/regex";
import { parsePagination } from "../../src/utils/pagination";
import { computeExpiresAt } from "../../src/services/notice.service";

describe("escapeRegex", () => {
  it("escapes regex metacharacters", () => {
    expect(escapeRegex("a.*b(c)[d]")).toBe("a\\.\\*b\\(c\\)\\[d\\]");
  });

  it("leaves plain text unchanged", () => {
    expect(escapeRegex("exam schedule")).toBe("exam schedule");
  });
});

describe("parsePagination", () => {
  it("uses defaults for missing values", () => {
    expect(parsePagination()).toEqual({ page: 1, limit: 20, offset: 0 });
  });

  it("computes the offset", () => {
    expect(parsePagination(3, 10)).toEqual({ page: 3, limit: 10, offset: 20 });
  });

  it("clamps invalid values", () => {
    expect(parsePagination(0, 999)).toEqual({ page: 1, limit: 50, offset: 0 });
    expect(parsePagination(-5, -1)).toEqual({ page: 1, limit: 1, offset: 0 });
  });
});

describe("computeExpiresAt", () => {
  it("keeps a date-only expiry until the end of that day in India", () => {
    expect(computeExpiresAt("2099-12-20")?.toISOString()).toBe(
      "2099-12-20T18:29:59.999Z",
    );
  });

  it("rejects a past date", () => {
    expect(() => computeExpiresAt("2000-01-01")).toThrow("future");
  });
});
