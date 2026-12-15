import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { PREVIEW_READ_ONLY_MESSAGE, writesAllowed } from "@/lib/utils/write-guard";
import {
  ADMIN_COOKIE_NAME,
  SUPABASE_ACCESS_COOKIE_NAME,
  createSessionToken,
  isProductionRuntime,
  sessionCookieOptions,
} from "@/lib/auth/session";
import { getClientIp, isSameOrigin } from "@/lib/security/request";
import { clearLoginFailures, isLoginBlocked, recordLoginFailure } from "@/lib/security/rate-limit";

const GENERIC_ERROR = "Wrong email or password.";
const DEFAULT_LOCAL_PASSWORDS = new Set(["admin12345", "change-me", "password"]);

function getAuthMode() {
  return process.env.AUTH_PROVIDER || "local";
}

function safeEqual(a, b) {
  const left = Buffer.from(String(a));
  const right = Buffer.from(String(b));
  if (left.length !== right.length) {
    timingSafeEqual(left, left);
    return false;
  }
  return timingSafeEqual(left, right);
}

// Only these emails may use the admin, even if other accounts exist in
// Supabase Auth. Set ADMIN_EMAILS as a comma-separated list on Vercel.
function getAllowedAdminEmails() {
  return (process.env.ADMIN_EMAILS || "")
    .split(",")
    .map((value) => value.trim().toLowerCase())
    .filter(Boolean);
}

async function loginWithSupabase(email, password) {
  const allowed = getAllowedAdminEmails();
  if (allowed.length === 0 && isProductionRuntime()) {
    throw new Error("NOT_CONFIGURED");
  }
  if (allowed.length > 0 && !allowed.includes(String(email).trim().toLowerCase())) {
    throw new Error("BAD_CREDENTIALS");
  }
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    throw new Error("NOT_CONFIGURED");
  }
  const client = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const { data, error } = await client.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    throw new Error("BAD_CREDENTIALS");
  }
  return {
    id: data.user.id,
    username: data.user.email || email,
    provider: "supabase",
    accessToken: data.session?.access_token || null,
  };
}

async function loginWithLocal(username, password) {
  const expectedUsername = process.env.ADMIN_USERNAME || "admin";
  const expectedPassword = process.env.ADMIN_PASSWORD || "admin12345";
  if (
    isProductionRuntime() &&
    (expectedPassword.length < 12 || DEFAULT_LOCAL_PASSWORDS.has(expectedPassword))
  ) {
    throw new Error("NOT_CONFIGURED");
  }
  const userOk = safeEqual(username, expectedUsername);
  const passOk = safeEqual(password, expectedPassword);
  if (!userOk || !passOk) {
    throw new Error("BAD_CREDENTIALS");
  }
  return { id: "local-admin", username, provider: "local", accessToken: null };
}

export async function POST(request) {
  if (!writesAllowed()) {
    return NextResponse.json({ message: PREVIEW_READ_ONLY_MESSAGE }, { status: 403 });
  }
  if (!(await isSameOrigin())) {
    return NextResponse.json({ message: "Request blocked." }, { status: 403 });
  }

  const ip = await getClientIp();
  if (isLoginBlocked(ip)) {
    return NextResponse.json(
      { message: "Too many tries. Please wait 15 minutes and try again." },
      { status: 429 },
    );
  }

  let body;
  try {
    body = await request.json();
  } catch (_error) {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 });
  }
  const username = typeof body?.username === "string" ? body.username.slice(0, 200) : "";
  const password = typeof body?.password === "string" ? body.password.slice(0, 200) : "";
  if (!username || !password) {
    return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
  }

  try {
    const user =
      getAuthMode() === "supabase"
        ? await loginWithSupabase(username, password)
        : await loginWithLocal(username, password);

    const token = await createSessionToken({
      sub: user.id,
      username: user.username,
      provider: user.provider,
      role: "admin",
    });

    clearLoginFailures(ip);
    const response = NextResponse.json({ ok: true });
    response.cookies.set(ADMIN_COOKIE_NAME, token, sessionCookieOptions());
    if (user.provider === "supabase" && user.accessToken) {
      // Supabase access tokens expire after about an hour, so the cookie does too.
      response.cookies.set(SUPABASE_ACCESS_COOKIE_NAME, user.accessToken, sessionCookieOptions(60 * 60));
    }
    return response;
  } catch (error) {
    if (error.message === "NOT_CONFIGURED" || error.message?.includes("not configured")) {
      return NextResponse.json(
        { message: "Admin sign-in is not set up on this server yet." },
        { status: 503 },
      );
    }
    recordLoginFailure(ip);
    return NextResponse.json({ message: GENERIC_ERROR }, { status: 401 });
  }
}
