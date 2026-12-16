export default function getSafeRedirect(
  rawFrom: string | null,
  origin: string,
  fallback = "/dashboard",
): string {
  if (!rawFrom) return fallback;
  if (!rawFrom.startsWith("/")) return fallback;
  if (rawFrom.startsWith("//")) return fallback;
  if (rawFrom.startsWith("/\\")) return fallback;
  if (rawFrom.startsWith("//")) return fallback;
  const blockedPaths = ["/login", "/api/auth/logout"];

  try {
    const baseOrigin = new URL(origin).origin;
    const parsedUrl = new URL(rawFrom, baseOrigin);
    if (parsedUrl.origin !== baseOrigin) {
      return fallback;
    }

    if (
      blockedPaths.some(
        (p) =>
          parsedUrl.pathname === p || parsedUrl.pathname.startsWith(`${p}/`),
      )
    )
      return fallback;

    return parsedUrl.pathname + parsedUrl.search + parsedUrl.hash;
  } catch {
    return fallback;
  }
}
