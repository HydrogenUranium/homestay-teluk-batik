import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { requireAdminSession, SUPABASE_ACCESS_COOKIE_NAME } from "@/lib/auth/session";
import { PREVIEW_READ_ONLY_MESSAGE, writesAllowed } from "@/lib/utils/write-guard";
import { isSameOrigin } from "@/lib/security/request";

export function badRequest(message = "Invalid request.") {
  return NextResponse.json({ message }, { status: 400 });
}

export async function assertAdmin() {
  if (!writesAllowed()) {
    return {
      ok: false,
      response: NextResponse.json({ message: PREVIEW_READ_ONLY_MESSAGE }, { status: 403 }),
    };
  }
  if (!(await isSameOrigin())) {
    return {
      ok: false,
      response: NextResponse.json({ message: "Request blocked." }, { status: 403 }),
    };
  }
  const session = await requireAdminSession();
  if (!session) {
    return {
      ok: false,
      response: NextResponse.json({ message: "Unauthorized" }, { status: 401 }),
    };
  }
  const supabaseAccessToken = (await cookies()).get(SUPABASE_ACCESS_COOKIE_NAME)?.value || null;
  return { ok: true, session, supabaseAccessToken };
}
