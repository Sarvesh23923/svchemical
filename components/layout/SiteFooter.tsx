import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { CONTACT } from "@/content/products";
import { NAV_AFTER, NAV_BEFORE, PRODUCTS_HREF, PRODUCT_LINKS } from "@/content/site";
import { ArrowIcon } from "@/components/ui/icons";
import { BackToTop } from "@/components/layout/BackToTop";

const COMPANY = [...NAV_BEFORE, ...NAV_AFTER];

const LEGAL = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

const link =
  "foot-link rounded-[2px] text-band-text transition-colors duration-200 hover:text-paper focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-light";

/**
 * The site footer: the hero's navy bench band once more, closing every page,
 * standing on a waterproofing membrane over the ground, where the page is signed off.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer bench-top relative isolate overflow-hidden text-paper">
      <div aria-hidden="true" className="band-grid absolute inset-0 -z-10" />
      <div className="mx-auto w-full max-w-[84rem] px-5 pt-16 pb-16 sm:px-8 sm:pt-20 sm:pb-20 lg:pt-24 3xl:max-w-[100rem]">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          {/* brand */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Shri Vignesh Chemical, home"
              className="inline-flex rounded-[4px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-light"
            >
              <Logo tone="dark" />
            </Link>
            <p className="mt-7 max-w-[26rem] text-[1.125rem] leading-relaxed text-pretty text-band-text">
              Admixtures, waterproofing, grouts and anchors from a single supplier, with a technical data sheet
              for every product.
            </p>
            <a
              href={CONTACT.phoneHref}
              className="group mt-8 inline-flex items-center gap-2 text-[1rem] font-semibold text-paper underline decoration-paper/30 underline-offset-[0.3em] transition-colors hover:decoration-paper focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-teal-light"
            >
              Talk to us on {CONTACT.phoneDisplay}
              <ArrowIcon className="size-[1.1rem] transition-transform duration-300 ease-(--ease-out-expo) group-hover:translate-x-1" />
            </a>
          </div>

          {/* sitemap */}
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="sheet-label">Products</h2>
              <ul className="mt-5 space-y-3.5 text-[0.98rem]">
                {PRODUCT_LINKS.map((p) => (
                  <li key={p.href}>
                    <Link href={p.href} className={link}>
                      {p.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href={PRODUCTS_HREF} className={link}>
                    All products
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="sheet-label">Company</h2>
              <ul className="mt-5 space-y-3.5 text-[0.98rem]">
                {COMPANY.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className={link}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="sheet-label">Get in touch</h2>
              <ul className="mt-5 space-y-3.5 text-[0.98rem]">
                <li>
                  <a href={CONTACT.phoneHref} className={link}>
                    {CONTACT.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONTACT.email}`} className={`${link} break-all`}>
                    {CONTACT.email}
                  </a>
                </li>
                <li>
                  <a href={CONTACT.mapHref} target="_blank" rel="noopener noreferrer" className={`${link} block leading-snug`}>
                    <address className="not-italic">
                      {CONTACT.street},
                      <br />
                      {CONTACT.locality}
                    </address>
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>
      </div>

      {/* the ground: a waterproofing membrane over soil, signed off */}
      <div className="foot-ground">
        <div className="mx-auto flex w-full max-w-[84rem] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-5 py-6 sm:px-8 3xl:max-w-[100rem]">
          <p className="text-[0.9375rem] text-band-text">
            <span className="font-semibold text-paper">
              &copy; <CopyrightYear /> Shri Vignesh Chemical
            </span>
            <span aria-hidden="true" className="mx-2.5 text-band-text/50">
              /
            </span>
            Made in Coimbatore, India
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[0.9375rem]">
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  );
}

/** The year, captured once into the static shell (Cache Components needs the choice made). */
async function CopyrightYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
