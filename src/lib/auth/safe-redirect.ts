/**
 * Validates post-authentication redirect paths to prevent open-redirect attacks.
 * Allows only relative app paths starting with a single '/'.
 */
export function getSafeRedirectPath(
  candidate: string | null | undefined,
  fallback = "/dashboard"
): string {
  if (!candidate || typeof candidate !== "string") return fallback;
  const trimmed = candidate.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\")) {
    return fallback;
  }
  return trimmed;
}
