import { headers } from "next/headers";

// Blocks cross-site requests (CSRF): a state-changing request must come from
// this same site. Modern browsers send Sec-Fetch-Site; older ones send Origin.
export async function isSameOrigin() {
  const h = await headers();
  const fetchSite = h.get("sec-fetch-site");
  if (fetchSite) {
    return fetchSite === "same-origin";
  }
  const origin = h.get("origin");
  if (!origin) return false;
  let originHost;
  try {
    originHost = new URL(origin).host;
  } catch (_error) {
    return false;
  }
  const hosts = [h.get("host"), h.get("x-forwarded-host")]
    .filter(Boolean)
    .flatMap((value) => value.split(",").map((part) => part.trim()));
  return hosts.includes(originHost);
}

export async function getClientIp() {
  const h = await headers();
  return (
    h.get("x-real-ip") ||
    (h.get("x-forwarded-for") || "").split(",")[0].trim() ||
    "unknown"
  );
}
