"use client";

import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { NAV_AFTER, NAV_BEFORE, PRODUCT_LINKS, PRODUCTS_HREF, isCurrent, type NavLink } from "@/content/site";
import { CONTACT } from "@/content/products";
import { ArrowIcon, MailIcon, PhoneIcon } from "@/components/ui/icons";
import { ProductGlyph } from "./ProductGlyph";

interface MobileMenuProps {
  id: string;
  open: boolean;
  pathname: string;
  onClose: () => void;
}

/**
 * Phone and tablet menu: a paper sheet under the header. While it is open the
 * page behind is inert and does not scroll, and Escape closes it.
 */
export function MobileMenu({ id, open, pathname, onClose }: MobileMenuProps) {
  const sheet = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const main = document.getElementById("main");
    const root = document.documentElement;
    main?.setAttribute("inert", "");
    root.style.overflow = "hidden";
    sheet.current?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      main?.removeAttribute("inert");
      root.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const big = (link: NavLink, i: number) => {
    const active = isCurrent(pathname, link.href);
    return (
      <li key={link.href} style={{ "--i": i } as CSSProperties}>
        <Link
          href={link.href}
          aria-current={active ? "page" : undefined}
          onClick={onClose}
          className="flex min-h-14 items-center justify-between border-b border-ink/10 py-3 text-[1.5rem] font-semibold tracking-[-0.02em] text-ink"
        >
          {link.label}
          {active && <span aria-hidden="true" className="h-[3px] w-6 rounded-full bg-teal" />}
        </Link>
      </li>
    );
  };

  return (
    <div
      id={id}
      ref={sheet}
      data-open={open}
      inert={!open}
      className="nav-sheet fixed inset-x-0 top-(--header-h) bottom-0 z-40 overflow-y-auto overscroll-contain bg-paper lg:hidden"
    >
      <nav aria-label="Main" className="flex min-h-full flex-col px-5 pt-2 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-8">
        <ul>
          {NAV_BEFORE.map((l, i) => big(l, i))}
          <li style={{ "--i": 1 } as CSSProperties} className="border-b border-ink/10 pb-3">
            <Link
              href={PRODUCTS_HREF}
              aria-current={pathname === PRODUCTS_HREF ? "page" : undefined}
              onClick={onClose}
              className="flex min-h-14 items-center justify-between pt-3 text-[1.5rem] font-semibold tracking-[-0.02em] text-ink"
            >
              Products
              <ArrowIcon className="size-5 text-ink-soft" />
            </Link>
            <ul className="grid gap-1 sm:grid-cols-3 sm:gap-3">
              {PRODUCT_LINKS.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={isCurrent(pathname, p.href) ? "page" : undefined}
                    onClick={onClose}
                    className="flex items-center gap-3.5 rounded-[3px] py-2 pr-2 aria-[current=page]:bg-ground sm:flex-col sm:items-start sm:bg-ground/60 sm:p-3"
                  >
                    <span className="grid size-12 shrink-0 place-items-end justify-center border-b-2 border-ink">
                      <ProductGlyph icon={p.icon} className="size-11" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[1rem] font-semibold text-ink">{p.label}</span>
                      <span className="block text-[0.85rem] leading-snug text-ink-soft">{p.blurb}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </li>
          {NAV_AFTER.map((l, i) => big(l, i + 2))}
        </ul>

        <div className="mt-auto pt-10" style={{ "--i": 4 } as CSSProperties}>
          <a
            href={CONTACT.phoneHref}
            className="flex h-13 items-center justify-center gap-2.5 rounded-full bg-ink text-[1rem] font-semibold text-paper transition-colors hover:bg-teal-deep"
          >
            <PhoneIcon className="size-[1.15rem]" />
            Call {CONTACT.phoneDisplay}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="mt-2 flex h-12 items-center justify-center gap-2 text-[0.95rem] font-medium text-ink-soft"
          >
            <MailIcon className="size-[1.1rem]" />
            {CONTACT.email}
          </a>
        </div>
      </nav>
    </div>
  );
}
