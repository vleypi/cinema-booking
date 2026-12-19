export const resolveSafeRedirect = (
  next: string | null | undefined,
  fallback: string,
  blockedPrefix?: string,
): string => {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return fallback;
  if (blockedPrefix && next.startsWith(blockedPrefix)) return fallback;

  return next;
};
