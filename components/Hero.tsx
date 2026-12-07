import { activeVariant, heroVariants } from "@/content/home";
import Link from "next/link";
import { CalculatorPreview } from "./CalculatorPreview";

// Everything on screen comes from one variant object (content/home.ts).
export function Hero() {
  const v = heroVariants[activeVariant];

  return (
    <section className="mx-auto grid max-w-[1440px] gap-10 px-4 pb-8 pt-6 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-[72px] lg:px-16 lg:pb-10 lg:pt-10">
      <div className="px-1 lg:px-0">
        <p className="t-label text-lemon-deep">{v.label}</p>
        <h1 className="t-h1 mt-4 lg:mt-6">{v.headline}</h1>
        <p className="mt-5 max-w-[560px] text-[17px] leading-[27px] text-muted lg:mt-8 lg:text-[21px] lg:leading-[33px]">
          {v.subcopy}
        </p>

        <div className="mt-8 flex flex-col items-stretch gap-5 lg:flex-row lg:items-center lg:gap-8">
          <Link
            href={v.ctaHref}
            className="inline-flex min-h-[52px] items-center justify-center rounded-btn bg-green px-8 text-[19px] font-semibold text-paper transition-colors duration-200 ease-out hover:bg-green-700"
          >
            {v.cta}
          </Link>
          <a
            href={v.link.href}
            className="inline-flex min-h-11 items-center justify-center self-center text-[17px] font-semibold text-green underline decoration-lemon decoration-2 underline-offset-[6px] lg:self-auto lg:text-[19px]"
          >
            {v.link.label}
          </a>
        </div>

        <ul className="mt-8 flex flex-col gap-4 lg:mt-10">
          {v.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-4 text-[17px] lg:items-center lg:text-[18px]">
              <span
                aria-hidden="true"
                className="mt-px flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-100 text-[16px] text-green"
              >
                ✓
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      <CalculatorPreview card={v.card} />
    </section>
  );
}
