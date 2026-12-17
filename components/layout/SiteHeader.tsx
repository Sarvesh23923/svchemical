"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { Logo } from "@/components/brand/Logo";
import { PhoneIcon } from "@/components/ui/icons";
import { CONTACT } from "@/content/products";
import { NAV_AFTER, NAV_BEFORE } from "@/content/site";
import { NavLinkItem } from "./nav/NavLinkItem";
import { ProductsMenu } from "./nav/ProductsMenu";
import { MobileMenu } from "./nav/MobileMenu";

const DESKTOP = "(min-width: 61.875rem)"; // the lg breakpoint

/**
 * Site header, fixed to the top of every page. It is clear over the page's own
 * backdrop and turns into a frosted paper bar once the page scrolls under it.
 * Desktop shows the links with a Products drawer; smaller screens get a menu sheet.
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const sheetId = useId();

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }, []);

  // close the sheet when a navigation lands
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenuOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    // the sheet only exists below lg; growing the window past it must not leave the page locked
    const mq = window.matchMedia(DESKTOP);
    const onMq = () => mq.matches && setMenuOpen(false);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("scroll", onScroll);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <>
      <header
        data-solid={scrolled}
        data-menu={menuOpen}
        className="site-header fixed inset-x-0 top-0 z-50 h-(--header-h)"
      >
        <div className="mx-auto grid h-full max-w-[90rem] grid-cols-[1fr_auto] items-center gap-x-6 px-5 sm:px-8 lg:grid-cols-[1fr_auto_1fr] lg:px-10 xl:px-12 3xl:max-w-[104rem]">
          <Link
            href="/"
            aria-label="Shri Vignesh Chemical, home"
            aria-current={pathname === "/" ? "page" : undefined}
            className="-m-1 justify-self-start rounded-sm p-1"
          >
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-4 lg:flex xl:gap-7">
            {NAV_BEFORE.map((l) => (
              <NavLinkItem key={l.href} {...l} pathname={pathname} />
            ))}
            <ProductsMenu pathname={pathname} />
            {NAV_AFTER.map((l) => (
              <NavLinkItem key={l.href} {...l} pathname={pathname} />
            ))}
          </nav>

          <div className="flex items-center gap-2 justify-self-end sm:gap-3">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/25 px-4 text-[0.95rem] font-medium whitespace-nowrap text-ink transition-[border-color,background-color] duration-200 hover:border-ink hover:bg-paper"
            >
              <PhoneIcon className="size-[1.1rem]" />
              <span className="sr-only sm:not-sr-only lg:max-xl:sr-only">{CONTACT.phoneDisplay}</span>
              <span className="sm:hidden lg:max-xl:inline" aria-hidden="true">
                Call
              </span>
            </a>

            <button
              ref={toggle}
              type="button"
              aria-expanded={menuOpen}
              aria-controls={sheetId}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
              data-open={menuOpen}
              className="menu-toggle -mr-2 grid size-11 place-items-center rounded-full text-ink lg:hidden"
            >
              <span aria-hidden="true" className="relative block h-3 w-5">
                <span className="menu-bar absolute inset-x-0 top-0 h-[2px] rounded-full bg-current" />
                <span className="menu-bar absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-current" />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* A sibling, not a child: the scrolled header's backdrop-filter would make it
        the containing block for this fixed sheet and collapse it to 0 height. */}
      <MobileMenu id={sheetId} open={menuOpen} pathname={pathname} onClose={closeMenu} />
    </>
  );
}
