import { createHmac, timingSafeEqual } from "node:crypto";

export const VERIFY_TOKEN_TTL_MS = 24 * 60 * 60 * 1000;

function secret() {
  const value = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!value) throw new Error("AUTH_SECRET is not configured");
  return value;
}

/**
 * A short signed link, so no extra database table is needed. The signature ties
 * the link to one account and an expiry date; once the account is verified the
 * same link no longer changes anything.
 */
export function createEmailVerificationToken(userId: string) {
  const payload = `${userId}.${Date.now() + VERIFY_TOKEN_TTL_MS}`;
  const signature = createHmac("sha256", secret()).update(payload).digest("base64url");
  return `${Buffer.from(payload).toString("base64url")}.${signature}`;
}

/** Returns the account id for a valid, unexpired link, or null. */
export function readEmailVerificationToken(token: string): string | null {
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;

  const payload = Buffer.from(encoded, "base64url").toString();
  const expected = createHmac("sha256", secret()).update(payload).digest("base64url");

  const given = Buffer.from(signature);
  const ours = Buffer.from(expected);
  if (given.length !== ours.length || !timingSafeEqual(given, ours)) return null;

  const [userId, expiresAt] = payload.split(".");
  if (!userId || !expiresAt) return null;
  if (!Number.isFinite(Number(expiresAt)) || Number(expiresAt) < Date.now()) return null;

  return userId;
}
