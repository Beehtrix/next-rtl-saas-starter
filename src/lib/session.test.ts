import { SignJWT } from "jose";
import { describe, expect, it } from "vitest";
import { decryptSession, encryptSession } from "./session";

describe("session tokens", () => {
  it("round-trips a valid payload", async () => {
    const token = await encryptSession({ userId: "u_1", role: "admin" });
    await expect(decryptSession(token)).resolves.toEqual({ userId: "u_1", role: "admin" });
  });

  it("rejects missing and tampered tokens", async () => {
    const token = await encryptSession({ userId: "u_1", role: "member" });
    const [header, , signature] = token.split(".");
    const forged = Buffer.from(JSON.stringify({ userId: "u_1", role: "admin" })).toString("base64url");

    await expect(decryptSession(undefined)).resolves.toBeNull();
    await expect(decryptSession(`${header}.${forged}.${signature}`)).resolves.toBeNull();
  });

  it("rejects tokens signed with another secret", async () => {
    const token = await new SignJWT({ userId: "u_1", role: "admin" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime("1h")
      .sign(new TextEncoder().encode("another-secret-that-is-long-enough-1234"));
    await expect(decryptSession(token)).resolves.toBeNull();
  });

  it("rejects expired tokens", async () => {
    const token = await new SignJWT({ userId: "u_1", role: "admin" })
      .setProtectedHeader({ alg: "HS256" })
      .setExpirationTime(Math.floor(Date.now() / 1000) - 60)
      .sign(new TextEncoder().encode("dev-only-secret-change-me-in-production-please"));
    await expect(decryptSession(token)).resolves.toBeNull();
  });
});
