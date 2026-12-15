// Simple login limiter: 5 failed tries per IP every 15 minutes.
// It lives in server memory, so it is a best-effort brake on password guessing,
// not a hard guarantee (each server instance keeps its own count).
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 5;
const failures = new Map();

function prune(now) {
  for (const [key, entry] of failures) {
    if (now - entry.start > WINDOW_MS) failures.delete(key);
  }
}

export function isLoginBlocked(key) {
  const now = Date.now();
  prune(now);
  const entry = failures.get(key);
  return !!entry && entry.count >= MAX_FAILURES;
}

export function recordLoginFailure(key) {
  const now = Date.now();
  const entry = failures.get(key);
  if (!entry || now - entry.start > WINDOW_MS) {
    failures.set(key, { start: now, count: 1 });
  } else {
    entry.count += 1;
  }
}

export function clearLoginFailures(key) {
  failures.delete(key);
}
