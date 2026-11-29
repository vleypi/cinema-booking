import type { Metadata } from "next";
import { AboutView } from "@/views/about";

export const metadata: Metadata = {
  title: "О нас и частые вопросы",
};

export default function Page() {
  return <AboutView />;
}
