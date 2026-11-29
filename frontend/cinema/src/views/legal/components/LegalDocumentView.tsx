import { joinClassNames } from "@luch/shared/lib";
import Link from "next/link";
import { ROUTES } from "@/shared/config";
import { CONTAINER_CLASS_NAME, MONO_LABEL_CLASS_NAME } from "@/shared/ui";

export interface ILegalSection {
  readonly heading: string;
  readonly paragraphs: readonly string[];
}

export interface ILegalDocument {
  readonly eyebrow: string;
  readonly title: string;
  readonly updatedAt: string;
  readonly intro: string;
  readonly sections: readonly ILegalSection[];
}

interface ILegalDocumentViewProps {
  document: ILegalDocument;
  activeRoute: string;
}

const RELATED_LINKS = [
  { href: ROUTES.privacy, label: "Политика конфиденциальности" },
  { href: ROUTES.offer, label: "Публичная оферта" },
  { href: ROUTES.about, label: "О нас и частые вопросы" },
] as const;

export const LegalDocumentView = ({ document, activeRoute }: ILegalDocumentViewProps) => (
  <article className="min-h-svh px-gutter pt-[calc(var(--spacing-nav)+3rem)] pb-24">
    <div className={CONTAINER_CLASS_NAME}>
      <div className="max-w-3xl space-y-12">
        <header className="space-y-4 border-b border-paper/13 pb-10">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className={MONO_LABEL_CLASS_NAME}>{document.eyebrow}</span>
            <span className="font-mono text-xs text-paper/45">{document.updatedAt}</span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[0.95] font-medium uppercase">
            {document.title}
          </h1>
          <p className="text-base leading-relaxed text-paper/72 sm:text-lg">{document.intro}</p>
        </header>

        <div className="space-y-10">
          {document.sections.map((section, index) => (
            <section key={section.heading} className="space-y-3 border-b border-paper/10 pb-8 last:border-b-0">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs text-warm">{String(index + 1).padStart(2, "0")}</span>
                <h2 className="font-display text-2xl font-medium text-paper uppercase sm:text-3xl">{section.heading}</h2>
              </div>
              <div className="space-y-3 pl-0 text-sm leading-relaxed text-paper/72 sm:pl-8 sm:text-base">
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <nav aria-label="Связанные документы" className="flex flex-wrap gap-3 border-t border-paper/13 pt-8">
          {RELATED_LINKS.filter((link) => link.href !== activeRoute).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={joinClassNames(
                "inline-flex min-h-11 items-center rounded-full border border-paper/24 px-5 text-sm font-medium text-paper transition-colors hover:border-paper",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  </article>
);
