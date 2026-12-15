import { NextResponse } from "next/server";
import { ADMIN_COOKIE_NAME, SUPABASE_ACCESS_COOKIE_NAME, sessionCookieOptions } from "@/lib/auth/session";
import { isSameOrigin } from "@/lib/security/request";

export async function POST() {
  if (!(await isSameOrigin())) {
    return NextResponse.json({ message: "Request blocked." }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  response.cookies.set(ADMIN_COOKIE_NAME, "", sessionCookieOptions(0));
  response.cookies.set(SUPABASE_ACCESS_COOKIE_NAME, "", sessionCookieOptions(0));
  return response;
}
