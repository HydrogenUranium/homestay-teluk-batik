import { NextResponse } from "next/server";
import { z } from "zod";
import { assertAdmin, badRequest } from "../guard";
import { HOMESTAY_SLUGS, MAX_UPLOAD_BYTES, detectImageType } from "@/lib/security/validate";
import { uploadImage } from "@/lib/data/provider";

const uploadSchema = z.object({
  homestaySlug: z.enum(HOMESTAY_SLUGS),
  altText: z.string().max(200).optional(),
});

export async function POST(request) {
  const auth = await assertAdmin();
  if (!auth.ok) {
    return auth.response;
  }

  try {
    const formData = await request.formData();
    const values = uploadSchema.parse({
      homestaySlug: formData.get("homestaySlug"),
      altText: formData.get("altText") || "",
    });

    const file = formData.get("file");
    if (!file || typeof file === "string") {
      return NextResponse.json({ message: "Image file is required." }, { status: 400 });
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return badRequest("The picture is too big. Please use one under 8 MB.");
    }
    const fileBuffer = Buffer.from(await file.arrayBuffer());
    const detected = detectImageType(fileBuffer);
    if (!detected) {
      return badRequest("Only JPEG, PNG or WebP pictures can be uploaded.");
    }
    const image = await uploadImage({
      homestaySlug: values.homestaySlug,
      altText: values.altText,
      fileBuffer,
      originalName: `photo.${detected.ext}`,
      contentType: detected.contentType,
    }, {
      accessToken: auth.supabaseAccessToken,
    });

    return NextResponse.json({ image }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message || "Failed to upload image." }, { status: 400 });
  }
}
