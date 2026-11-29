"use client";

import { joinClassNames } from "@luch/shared/lib";
import Link from "next/link";
import { ROUTES, SECTION_IDS, SITE_TEXT } from "@/shared/config";
import { BrandMark, ButtonLink, CONTAINER_CLASS_NAME } from "@/shared/ui";
import { useCustomerMe } from "@/entities/customer";
import { CinemaSwitcher } from "@/features/select-cinema";
import { EdgeBlur } from "@/widgets/site-header/components/EdgeBlur";
import { useHideOnScroll } from "@/widgets/site-header/hooks/useHideOnScroll";

const NAV_LINKS = [
  { href: `${ROUTES.home}#${SECTION_IDS.afisha}`, label: SITE_TEXT.navAfisha },
  { href: `${ROUTES.home}#${SECTION_IDS.schedule}`, label: SITE_TEXT.navSchedule },
  { href: `${ROUTES.home}#${SECTION_IDS.comingSoon}`, label: SITE_TEXT.navComingSoon },
  { href: ROUTES.about, label: SITE_TEXT.navAbout },
] as const;

export const SiteHeader = () => {
  const isHidden = useHideOnScroll(false);
  const { data: customer } = useCustomerMe();

  return (
    <>
      <EdgeBlur />
      <header
        data-hidden={isHidden || undefined}
        className="fixed inset-x-0 top-0 z-50 h-nav px-gutter transition-transform duration-500 ease-out-expo data-hidden:-translate-y-[110%]"
      >
        <div className={joinClassNames(CONTAINER_CLASS_NAME, "flex h-full items-center justify-between gap-4")}>
          <div className="flex min-w-0 items-center gap-4">
            <Link href={ROUTES.home} aria-label={SITE_TEXT.homeLabel} className="inline-flex items-center gap-2.5">
              <BrandMark className="size-6.5" />
              <span className="font-display text-2xl leading-none font-semibold tracking-[0.06em] uppercase">{SITE_TEXT.brand}</span>
            </Link>
            <CinemaSwitcher />
          </div>

          <div className="flex shrink-0 items-center gap-5">
            <nav aria-label={SITE_TEXT.navLabel} className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex min-h-11 items-center px-3 text-[0.9rem] font-medium text-paper/76 transition-colors hover:text-paper"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <ButtonLink href={customer ? ROUTES.cabinet : ROUTES.login} prefetch={false} size="small" className="shrink-0">
              {customer ? SITE_TEXT.cabinet : SITE_TEXT.login}
            </ButtonLink>
          </div>
        </div>
      </header>
    </>
  );
};
