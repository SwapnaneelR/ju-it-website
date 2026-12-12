import { describe, expect, it } from "vitest";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import {
  hashPassword,
  signToken,
  verifyToken,
} from "../../src/services/auth.service";
import { AppError } from "../../src/middleware/error.middleware";

describe("password hashing", () => {
  it("hashes a password that bcrypt can verify", async () => {
    const hash = await hashPassword("secret123");
    expect(hash).not.toBe("secret123");
    expect(await bcrypt.compare("secret123", hash)).toBe(true);
    expect(await bcrypt.compare("wrong", hash)).toBe(false);
  });
});

describe("JWT helpers", () => {
  it("round-trips a valid payload", () => {
    const token = signToken({ id: "abc", role: "super_admin" });
    expect(verifyToken(token)).toEqual({ id: "abc", role: "super_admin" });
  });

  it("rejects a malformed token with a 401 AppError", () => {
    expect(() => verifyToken("not-a-token")).toThrow(AppError);
    try {
      verifyToken("not-a-token");
    } catch (err) {
      expect((err as AppError).statusCode).toBe(401);
    }
  });

  it("rejects a token signed with the wrong secret", () => {
    const token = jwt.sign({ id: "abc", role: "admin" }, "wrong-secret");
    expect(() => verifyToken(token)).toThrow(AppError);
  });

  it("rejects a token with an invalid payload shape", () => {
    const token = jwt.sign({ id: 123, role: "admin" }, "test-jwt-secret");
    expect(() => verifyToken(token)).toThrow(AppError);
  });
});
