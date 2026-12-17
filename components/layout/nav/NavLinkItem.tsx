import Link from "next/link";
import { isCurrent } from "@/content/site";

/**
 * The bench-tab marker under a nav item: a light-teal bar that is full for the
 * current section and grows a quarter of the way on hover, like the bench tabs.
 */
export function NavMarker({ active }: { active: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-1 -bottom-px h-[2px] origin-left rounded-full bg-teal transition-transform duration-500 ease-(--ease-out-expo) ${
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-25"
      }`}
    />
  );
}

export function NavLinkItem({ href, label, pathname }: { href: string; label: string; pathname: string }) {
  const active = isCurrent(pathname, href);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group relative inline-flex h-11 items-center px-1 text-[0.95rem] font-medium whitespace-nowrap transition-colors duration-200 ${
        active ? "text-ink" : "text-ink-soft hover:text-ink"
      }`}
    >
      {label}
      <NavMarker active={active} />
    </Link>
  );
}
