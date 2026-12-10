// The key that signs session cookies and upload tickets. A server must have its own long random SESSION_SECRET:
// with a known key anyone could forge a super-admin's cookie, so production refuses to start without one.
const DEV_ONLY = "dev-only-change-me-0123456789abcdef0123456789";
export const MIN_SECRET_LENGTH = 32;

/** Throws when this is a production server without a proper SESSION_SECRET. Called at start-up (instrumentation.ts). */
export function checkSessionSecret() {
  const s = process.env.SESSION_SECRET;
  if (process.env.NODE_ENV === "production" && (!s || s.length < MIN_SECRET_LENGTH || s === "change-me")) {
    throw new Error(`SESSION_SECRET must be set to a random value of at least ${MIN_SECRET_LENGTH} characters (e.g. \`openssl rand -hex 32\`).`);
  }
}

export function sessionSecret(): Uint8Array {
  checkSessionSecret();
  return new TextEncoder().encode(process.env.SESSION_SECRET || DEV_ONLY);
}
