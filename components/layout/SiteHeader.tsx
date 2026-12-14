import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { CONTACT } from "@/content/products";

export function SiteHeader() {
  return (
    <header className="relative z-10">
      <div className="mx-auto flex h-20 max-w-[90rem] 3xl:max-w-[104rem] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" aria-label="Shri Vignesh Chemical, home" className="-m-1 rounded-sm p-1">
          <Logo />
        </Link>

        <nav aria-label="Contact" className="flex items-center gap-2 sm:gap-6">
          <a
            href={`mailto:${CONTACT.email}`}
            className="hidden items-center gap-2 text-[0.95rem] text-ink-soft transition-colors hover:text-ink md:inline-flex"
          >
            <MailIcon className="size-[1.1rem]" />
            {CONTACT.email}
          </a>
          <a
            href={CONTACT.phoneHref}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-ink/25 px-4 text-[0.95rem] font-medium text-ink transition-[border-color,background-color] duration-200 hover:border-ink hover:bg-paper"
          >
            <PhoneIcon className="size-[1.1rem]" />
            <span className="sr-only sm:not-sr-only">{CONTACT.phoneDisplay}</span>
            <span className="sm:hidden" aria-hidden="true">Call</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
