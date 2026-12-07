"use client";

import { useState } from "react";

type Item = { label: string; href: string };

// Two-line menu icon on mobile, opens a simple panel under the header.
export function MobileMenu({ links, cta }: { links: Item[]; cta: Item }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 flex-col items-center justify-center gap-[7px] rounded-btn"
      >
        <span className="block h-[2px] w-6 bg-green" />
        <span className="block h-[2px] w-6 bg-green" />
      </button>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="absolute inset-x-0 top-full z-10 border-y border-line bg-paper px-6 py-4"
        >
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={close}
                  className="flex min-h-11 items-center text-[17px] text-ink"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={cta.href}
                onClick={close}
                className="flex min-h-11 items-center justify-center rounded-btn bg-green px-7 py-3 text-[17px] font-semibold text-paper"
              >
                {cta.label}
              </a>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
}
