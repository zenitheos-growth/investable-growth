import Link from "next/link";
import { method } from "@/content/home";

export function Method() {
  return (
    <section id={method.id} aria-labelledby="method-title" className="scroll-mt-6 bg-green text-paper">
      <div className="mx-auto max-w-[1440px] px-4 py-14 lg:px-16 lg:py-24">
        <p className="t-label text-lemon">{method.label}</p>
        <h2 id="method-title" className="t-h2 mt-3 max-w-[820px] !text-paper">
          {method.title}
        </h2>
        <p className="mt-5 max-w-[720px] text-[17px] leading-[27px] text-paper/85 lg:text-[19px] lg:leading-[30px]">
          {method.intro}
        </p>

        <h3 className="mt-12 text-[22px] font-semibold leading-[30px] !text-paper">
          {method.checksTitle}
        </h3>
        <ol className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {method.checks.map((check, i) => (
            <li key={check.title} className="border-t border-paper/25 pt-5">
              <span className="t-label text-lemon">Check {i + 1}</span>
              <h4 className="mt-2 text-[19px] font-semibold leading-[26px]">{check.title}</h4>
              <p className="mt-3 text-[16px] font-medium leading-6 text-paper">{check.question}</p>
              <p className="mt-3 text-[16px] leading-6 text-paper/80">{check.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="text-[22px] font-semibold leading-[30px] !text-paper">
              {method.limitTitle}
            </h3>
            <p className="mt-3 text-[17px] leading-[27px] text-paper/85">{method.limitBody}</p>
          </div>
          <div>
            <h3 className="text-[22px] font-semibold leading-[30px] !text-paper">
              {method.leavesOutTitle}
            </h3>
            <p className="mt-3 text-[17px] leading-[27px] text-paper/85">{method.leavesOutBody}</p>
          </div>
        </div>

        <Link
          href={method.link.href}
          className="mt-10 inline-flex min-h-11 items-center text-[19px] font-semibold text-paper underline decoration-lemon decoration-2 underline-offset-[6px]"
        >
          {method.link.label}
        </Link>
      </div>
    </section>
  );
}
