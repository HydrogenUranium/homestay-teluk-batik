// Safety switch for preview deployments.
// Vercel preview builds share environment variables with production, including
// the Supabase service key. Any deployment that is not production must never
// write to the database or storage, and must not let anyone sign in to admin.
// Writes are allowed only on the production deployment, on a local machine
// (no VERCEL_ENV), or when ALLOW_PREVIEW_WRITES is "true" (set it only for a
// preview that points at a separate test Supabase project).

export function writesAllowed() {
  const env = process.env.VERCEL_ENV;
  if (!env) return true;
  if (env === "production") return true;
  return process.env.ALLOW_PREVIEW_WRITES === "true";
}

export const PREVIEW_READ_ONLY_MESSAGE =
  "This is a read-only preview. Admin and all changes are turned off here.";

export function assertWritesAllowed() {
  if (!writesAllowed()) {
    throw new Error(PREVIEW_READ_ONLY_MESSAGE);
  }
}
