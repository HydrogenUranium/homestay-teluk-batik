import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "htb_admin_session";
export const SUPABASE_ACCESS_COOKIE_NAME = "htb_sb_access_token";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 3; // 3 days

const encoder = new TextEncoder();
const ISSUER = "homestay-teluk-batik";
const AUDIENCE = "htb-admin";
const PLACEHOLDER_SECRETS = new Set([
  "local-dev-secret-change-me",
  "change-this-for-production",
]);

export function isProductionRuntime() {
  return process.env.NODE_ENV === "production" && !!process.env.VERCEL_ENV;
}

// On Vercel the secret must be set, long and not a placeholder. Without it,
// nobody can sign in (fail closed) instead of everyone being able to forge a
// session with a known default secret.
function getSecret() {
  const secret = process.env.AUTH_SECRET || "";
  if (isProductionRuntime()) {
    if (secret.length < 32 || PLACEHOLDER_SECRETS.has(secret)) {
      return null;
    }
    return encoder.encode(secret);
  }
  return encoder.encode(secret || "local-dev-secret-change-me");
}

export function sessionCookieOptions(maxAge = SESSION_MAX_AGE_SECONDS) {
  return {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge,
  };
}

export async function createSessionToken(payload) {
  const secret = getSecret();
  if (!secret) {
    throw new Error("Admin sign-in is not configured on this server.");
  }
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_MAX_AGE_SECONDS}s`)
    .sign(secret);
}

export async function verifySessionToken(token) {
  const secret = getSecret();
  if (!secret || !token) return null;
  try {
    const { payload } = await jwtVerify(token, secret, {
      algorithms: ["HS256"],
      issuer: ISSUER,
      audience: AUDIENCE,
    });
    if (payload.role !== "admin") return null;
    return payload;
  } catch (_error) {
    return null;
  }
}

export async function getAdminSession() {
  const token = (await cookies()).get(ADMIN_COOKIE_NAME)?.value;
  if (!token) {
    return null;
  }
  return verifySessionToken(token);
}

export async function requireAdminSession() {
  return getAdminSession();
}
