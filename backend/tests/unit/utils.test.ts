import { describe, expect, it } from "vitest";
import { escapeRegex } from "../../src/utils/regex";
import { parsePagination } from "../../src/utils/pagination";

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
