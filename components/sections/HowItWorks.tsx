import Link from "next/link";
import { howItWorks } from "@/content/home";

export function HowItWorks() {
  return (
    <section
      id={howItWorks.id}
      aria-labelledby="how-it-works-title"
      className="mx-auto max-w-[1440px] scroll-mt-6 px-4 py-14 lg:px-16 lg:py-24"
    >
      <div className="border-t-2 border-green pt-6 lg:pt-8">
        <p className="t-label text-lemon-deep">{howItWorks.label}</p>
        <h2 id="how-it-works-title" className="t-h2 mt-3 max-w-[720px]">
          {howItWorks.title}
        </h2>

        <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-12">
          {howItWorks.steps.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100 text-[17px] font-semibold text-green"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="t-h3">{step.title}</h3>
                <p className="mt-2 text-[17px] leading-[27px] text-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link
          href={howItWorks.cta.href}
          className="mt-10 inline-flex min-h-[52px] items-center rounded-btn bg-green px-8 text-[19px] font-semibold text-paper transition-colors duration-200 ease-out hover:bg-green-700"
        >
          {howItWorks.cta.label}
        </Link>
      </div>
    </section>
  );
}
