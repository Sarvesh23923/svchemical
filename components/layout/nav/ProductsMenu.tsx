"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { PRODUCT_LINKS, PRODUCTS_HREF, isCurrent } from "@/content/site";
import { ArrowIcon, ChevronIcon } from "@/components/ui/icons";
import { ProductGlyph } from "./ProductGlyph";
import { NavMarker } from "./NavLinkItem";

const OPEN_DELAY = 90; // ms of hover before the drawer opens, so passing pointers don't flash it
const CLOSE_DELAY = 160; // ms of grace when the pointer crosses the gap to the drawer

/**
 * Desktop "Products" disclosure: a button that opens a drawer of the product
 * lines. Hover opens it with intent delays; click, Enter and Space toggle it;
 * Escape or clicking away closes it and returns focus to the button.
 */
export function ProductsMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const panelId = useId();
  const current = isCurrent(pathname, PRODUCTS_HREF);

  const schedule = (next: boolean, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  };

  // close on navigation
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div
      ref={wrap}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && schedule(true, OPEN_DELAY)}
      onPointerLeave={(e) => e.pointerType === "mouse" && schedule(false, CLOSE_DELAY)}
      onBlur={(e) => {
        if (!wrap.current?.contains(e.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          clearTimeout(timer.current);
          setOpen((o) => !o);
        }}
        className={`group relative inline-flex h-11 items-center gap-1.5 px-1 text-[0.95rem] font-medium transition-colors duration-200 ${
          current || open ? "text-ink" : "text-ink-soft hover:text-ink"
        }`}
      >
        Products
        <ChevronIcon
          className={`size-4 transition-transform duration-300 ease-(--ease-out-expo) ${open ? "rotate-180" : ""}`}
        />
        <NavMarker active={current} />
      </button>

      {/* The drawer: a paper specimen tray. It stays mounted so it can animate out. */}
      <div
        id={panelId}
        data-open={open}
        inert={!open}
        className="nav-drawer absolute top-full left-1/2 z-50 w-[min(44rem,calc(100vw-4rem))] -translate-x-1/2 pt-3"
      >
        <div className="rounded-[4px] border border-ink/10 bg-paper shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_2px_6px_-2px_rgb(11_42_74/0.08),0_32px_60px_-34px_rgb(11_42_74/0.45)]">
          <ul className="grid grid-cols-3 gap-1 p-2">
            {PRODUCT_LINKS.map((p) => {
              const here = isCurrent(pathname, p.href);
              return (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    aria-current={here ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className="group/item flex h-full flex-col rounded-[3px] p-4 transition-colors duration-200 hover:bg-ground aria-[current=page]:bg-ground"
                  >
                    {/* the sample on its bench lip */}
                    <span className="relative mb-4 flex h-16 items-end justify-center border-b-2 border-ink">
                      <ProductGlyph
                        icon={p.icon}
                        className="size-14 transition-transform duration-500 ease-(--ease-out-expo) group-hover/item:-translate-y-1"
                      />
                    </span>
                    <span className="text-[0.95rem] font-semibold tracking-[-0.01em] text-ink">{p.label}</span>
                    <span className="mt-1 text-[0.85rem] leading-snug text-ink-soft">{p.blurb}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center justify-between gap-4 border-t border-ink/10 px-6 py-3.5">
            <Link
              href={PRODUCTS_HREF}
              aria-current={pathname === PRODUCTS_HREF ? "page" : undefined}
              onClick={() => setOpen(false)}
              className="group/all inline-flex h-11 items-center gap-2 text-[0.92rem] font-semibold text-ink"
            >
              All products
              <ArrowIcon className="size-4 transition-transform duration-300 ease-(--ease-out-expo) group-hover/all:translate-x-1" />
            </Link>
            <p className="text-[0.85rem] text-ink-soft">Every grade ships with a technical data sheet.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
