import { updateCurriculumSchema } from "../../src/validators/curriculum.validator";
import { describe, expect, it } from "vitest";
import {
  createNoticeSchema,
  noticeQuerySchema,
} from "../../src/validators/notice.validator";
import {
  loginSchema,
  registerSchema,
} from "../../src/validators/auth.validator";
import { updateAdminSchema } from "../../src/validators/admin.validator";

describe("noticeQuerySchema", () => {
  it("applies pagination defaults", () => {
    expect(noticeQuerySchema.parse({})).toEqual({ page: 1, limit: 20 });
  });

  it("coerces string page/limit", () => {
    expect(noticeQuerySchema.parse({ page: "3", limit: "10" })).toMatchObject({
      page: 3,
      limit: 10,
    });
  });

  it("rejects a limit above the maximum", () => {
    expect(noticeQuerySchema.safeParse({ limit: "51" }).success).toBe(false);
  });
});

describe("createNoticeSchema", () => {
  it("trims title and defaults status to published", () => {
    expect(createNoticeSchema.parse({ title: "  Hello  " })).toMatchObject({
      title: "Hello",
      status: "published",
    });
  });

  it("rejects an empty title", () => {
    expect(createNoticeSchema.safeParse({ title: "   " }).success).toBe(false);
  });

  it("rejects an unknown status", () => {
    expect(
      createNoticeSchema.safeParse({ title: "x", status: "bogus" }).success,
    ).toBe(false);
  });
});

describe("auth validators", () => {
  it("accepts a valid registration and trims fields", () => {
    expect(
      registerSchema.parse({
        username: "  admin ",
        email: " admin@ju.edu ",
        password: "secret123",
      }),
    ).toEqual({
      username: "admin",
      email: "admin@ju.edu",
      password: "secret123",
    });
  });

  it("rejects a bad email and short password", () => {
    expect(
      registerSchema.safeParse({
        username: "admin",
        email: "nope",
        password: "123",
      }).success,
    ).toBe(false);
  });

  it("accepts a login with just email and password", () => {
    expect(
      loginSchema.safeParse({ email: "a@b.com", password: "x" }).success,
    ).toBe(true);
  });
});

describe("updateAdminSchema", () => {
  it("allows an empty update", () => {
    expect(updateAdminSchema.parse({})).toEqual({});
  });

  it("rejects a short password and an unknown role", () => {
    expect(updateAdminSchema.safeParse({ password: "123" }).success).toBe(false);
    expect(updateAdminSchema.safeParse({ role: "owner" }).success).toBe(false);
  });
});

describe("curriculum years", () => {
  const parse = (years: string) => updateCurriculumSchema.safeParse({ years });

  it("accepts a year range or a start year that is still current", () => {
    expect(parse("2019-2024").data?.years).toBe("2019–2024");
    expect(parse("2025 - Current").data?.years).toBe("2025–current");
  });

  it("rejects a backwards range or another word", () => {
    expect(parse("2024-2019").success).toBe(false);
    expect(parse("2025-now").success).toBe(false);
  });
});
