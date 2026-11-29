import type { Metadata } from "next";
import { ROUTES } from "@/shared/config";
import { LegalDocumentView, PRIVACY_DOCUMENT } from "@/views/legal";

export const metadata: Metadata = {
  title: "Политика конфиденциальности",
};

export default function Page() {
  return <LegalDocumentView document={PRIVACY_DOCUMENT} activeRoute={ROUTES.privacy} />;
}
