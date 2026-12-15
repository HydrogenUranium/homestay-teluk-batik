import { NextResponse } from "next/server";
import { assertAdmin, badRequest } from "../../guard";
import { isKnownHomestaySlug, isSafeId } from "@/lib/security/validate";
import { removeBlockedDate } from "@/lib/data/provider";

export async function DELETE(request, { params }) {
  const auth = await assertAdmin();
  if (!auth.ok) {
    return auth.response;
  }

  try {
    const { id } = await params;
    const homestaySlug = request.nextUrl.searchParams.get("homestaySlug");
    if (!isKnownHomestaySlug(homestaySlug) || !isSafeId(id)) {
      return badRequest();
    }

    await removeBlockedDate(homestaySlug, id, { accessToken: auth.supabaseAccessToken });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json({ message: error.message || "Failed to remove blocked date." }, { status: 400 });
  }
}
