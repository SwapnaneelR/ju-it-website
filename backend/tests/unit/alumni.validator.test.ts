import { describe, expect, it } from "vitest";
import {
  alumniQuerySchema,
  createAlumniSchema,
  importAlumniSchema,
  updateAlumniSchema,
} from "../../src/validators/alumni.validator";

describe("alumniQuerySchema", () => {
  it("coerces a string batch", () => {
    expect(alumniQuerySchema.parse({ batch: "2024" })).toEqual({
      batch: 2024,
    });
  });

  it("rejects a batch before 2004", () => {
    expect(alumniQuerySchema.safeParse({ batch: "2003" }).success).toBe(false);
  });
});

describe("createAlumniSchema", () => {
  it("trims the name and keeps optional fields", () => {
    expect(
      createAlumniSchema.parse({
        name: "  Ada Lovelace  ",
        company: "Analytical Engines",
        linkedin_url: "https://www.linkedin.com/in/ada",
        batch: "2020",
      }),
    ).toMatchObject({
      name: "Ada Lovelace",
      company: "Analytical Engines",
      batch: 2020,
    });
  });

  it("turns a blank linkedin url into null", () => {
    expect(
      createAlumniSchema.parse({ name: "Ada", batch: 2020, linkedin_url: "  " }),
    ).toMatchObject({ linkedin_url: null });
  });

  it("rejects a missing name and a malformed url", () => {
    expect(createAlumniSchema.safeParse({ batch: 2020 }).success).toBe(false);
    expect(
      createAlumniSchema.safeParse({
        name: "Ada",
        batch: 2020,
        linkedin_url: "not-a-url",
      }).success,
    ).toBe(false);
  });
});

describe("updateAlumniSchema", () => {
  it("allows an empty update", () => {
    expect(updateAlumniSchema.parse({})).toEqual({});
  });

  it("rejects an unknown field", () => {
    expect(updateAlumniSchema.safeParse({ email: "a@b.com" }).success).toBe(
      false,
    );
  });
});

describe("importAlumniSchema", () => {
  it("accepts rows without a batch when a payload batch is given", () => {
    const parsed = importAlumniSchema.safeParse({
      items: [{ name: "Ada" }, { name: "Alan" }],
      mode: "append",
      batch: 2024,
    });
    expect(parsed.success).toBe(true);
  });

  it("rejects an empty import and an unknown mode", () => {
    expect(
      importAlumniSchema.safeParse({ items: [], mode: "append" }).success,
    ).toBe(false);
    expect(
      importAlumniSchema.safeParse({
        items: [{ name: "Ada", batch: 2024 }],
        mode: "merge",
      }).success,
    ).toBe(false);
  });
});
