import Link from "next/link";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { nav } from "@/content/home";

export function Header() {
  return (
    <header className="relative">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 py-5 lg:px-16 lg:py-6">
        <Link href="/" aria-label="Investable Growth home" className="inline-flex min-h-11 items-center rounded-btn">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          {nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-[17px] text-ink hover:text-green"
            >
              {link.label}
            </a>
          ))}
          <a
            href={nav.cta.href}
            className="inline-flex min-h-11 items-center rounded-btn bg-green px-7 py-3 text-[17px] font-semibold text-paper transition-colors duration-200 ease-out hover:bg-green-700"
          >
            {nav.cta.label}
          </a>
        </nav>

        <MobileMenu links={nav.links} cta={nav.cta} />
      </div>
    </header>
  );
}
