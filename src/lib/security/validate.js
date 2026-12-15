import { HOMESTAYS } from "@/lib/data/homestays";

export const HOMESTAY_SLUGS = HOMESTAYS.map((home) => home.slug);

export function isKnownHomestaySlug(slug) {
  return typeof slug === "string" && HOMESTAY_SLUGS.includes(slug);
}

// Ids are UUIDs or simple generated ids. Nothing with slashes or dots.
export function isSafeId(id) {
  return typeof id === "string" && /^[A-Za-z0-9_-]{1,80}$/.test(id);
}

export const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;

// Reads the first bytes of the file to confirm it really is a JPEG, PNG or
// WebP picture. The file name and the browser's stated type are not trusted.
export function detectImageType(buffer) {
  if (!buffer || buffer.length < 12) return null;
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return { contentType: "image/jpeg", ext: "jpg" };
  }
  if (
    buffer[0] === 0x89 && buffer[1] === 0x50 && buffer[2] === 0x4e && buffer[3] === 0x47 &&
    buffer[4] === 0x0d && buffer[5] === 0x0a && buffer[6] === 0x1a && buffer[7] === 0x0a
  ) {
    return { contentType: "image/png", ext: "png" };
  }
  if (buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    return { contentType: "image/webp", ext: "webp" };
  }
  return null;
}
