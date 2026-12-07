import Link from "next/link";
import { Logo } from "@/components/Logo";
import { disclaimer, footer } from "@/content/home";

// No legal entity text yet: it appears only on the legal pages, which are not built.
export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 py-10 lg:flex-row lg:items-start lg:justify-between lg:px-16 lg:py-14">
        <div className="max-w-[420px]">
          <Logo />
          <p className="t-small mt-4 text-muted">{disclaimer}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-col gap-1 lg:items-end">
            {footer.links.map((link) => (
              <li key={link.href}>
                {link.href.startsWith("/") ? (
                  <Link href={link.href} className="flex min-h-11 items-center text-[17px] text-ink hover:text-green">
                    {link.label}
                  </Link>
                ) : (
                  <a href={link.href} className="flex min-h-11 items-center text-[17px] text-ink hover:text-green">
                    {link.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </footer>
  );
}
