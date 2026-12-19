import { resolveSafeRedirect } from "@luch/shared/lib";
import { ROUTES } from "@/shared/config";

export const resolveRedirect = (next: string | undefined): string => resolveSafeRedirect(next, ROUTES.home, ROUTES.login);
