import type { Metadata } from "next";
import { ROUTES } from "@/shared/config";
import { LegalDocumentView, OFFER_DOCUMENT } from "@/views/legal";

export const metadata: Metadata = {
  title: "Публичная оферта",
};

export default function Page() {
  return <LegalDocumentView document={OFFER_DOCUMENT} activeRoute={ROUTES.offer} />;
}
